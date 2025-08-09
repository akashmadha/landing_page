const express = require('express');
const multer = require('multer');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// MySQL Database Configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'musiclab',
  port: process.env.DB_PORT || 3306
};

// Create database connection pool
const pool = mysql.createPool(dbConfig);

// Initialize database tables
async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // Create users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create songs table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS songs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        artist VARCHAR(255) NOT NULL,
        filename VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) NOT NULL,
        size BIGINT NOT NULL,
        mimetype VARCHAR(100) NOT NULL,
        uploaded_by VARCHAR(50) NOT NULL,
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        url VARCHAR(500) NOT NULL,
        duration VARCHAR(10) DEFAULT '0:00',
        FOREIGN KEY (uploaded_by) REFERENCES users(username)
      )
    `);

    // Insert default admin user if not exists
    const hashedPassword = await bcrypt.hash('password', 10);
    await connection.execute(`
      INSERT IGNORE INTO users (username, email, password) 
      VALUES ('admin', 'admin@musiclab.com', ?)
    `, [hashedPassword]);

    connection.release();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
const songsDir = path.join(uploadsDir, 'songs');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(songsDir)) {
  fs.mkdirSync(songsDir, { recursive: true });
}

// Serve uploaded files
app.use('/uploads', express.static(uploadsDir));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, songsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg',
      'audio/m4a', 'audio/aac', 'audio/flac'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!', timestamp: new Date().toISOString() });
});

// Login endpoint
app.post('/api/auth/login', [
  body('username').notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;
    
    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    connection.release();

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload song endpoint (protected)
app.post('/api/songs/upload', authenticateToken, upload.single('song'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const songData = {
      title: req.body.title || req.file.originalname.replace(/\.[^/.]+$/, ""),
      artist: req.body.artist || 'Your Name',
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      uploadedBy: req.user.username,
      url: `/uploads/songs/${req.file.filename}`,
      duration: req.body.duration || '0:00'
    };

    const connection = await pool.getConnection();
    const [result] = await connection.execute(`
      INSERT INTO songs (title, artist, filename, original_name, size, mimetype, uploaded_by, url, duration)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      songData.title, songData.artist, songData.filename, songData.originalName,
      songData.size, songData.mimetype, songData.uploadedBy, songData.url, songData.duration
    ]);
    connection.release();

    const uploadedSong = { ...songData, id: result.insertId };
    console.log('Song uploaded:', uploadedSong);

    res.status(201).json({
      message: 'Song uploaded successfully',
      song: uploadedSong
    });
  } catch (error) {
    console.error('Upload error:', error);
    if (error.message === 'Only audio files are allowed!') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Get all songs endpoint
app.get('/api/songs', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [songs] = await connection.execute(`
      SELECT 
        id,
        title,
        artist,
        filename,
        original_name AS originalName,
        size,
        mimetype,
        uploaded_by AS uploadedBy,
        uploaded_at AS uploadedAt,
        url,
        duration
      FROM songs
      ORDER BY uploaded_at DESC
    `);
    connection.release();

    res.json({ songs });
  } catch (error) {
    console.error('Error fetching songs:', error);
    res.status(500).json({ error: 'Failed to fetch songs' });
  }
});

// Delete song endpoint (protected)
app.delete('/api/songs/:id', authenticateToken, async (req, res) => {
  try {
    const songId = parseInt(req.params.id);
    
    const connection = await pool.getConnection();
    
    // Get song details before deletion
    const [songs] = await connection.execute(
      'SELECT * FROM songs WHERE id = ?',
      [songId]
    );

    if (songs.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Song not found' });
    }

    const song = songs[0];
    
    // Delete from database
    await connection.execute(
      'DELETE FROM songs WHERE id = ?',
      [songId]
    );
    connection.release();

    // Remove file from filesystem
    const filePath = path.join(songsDir, song.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    console.log(`Song ${songId} deleted by ${req.user.username}`);
    res.json({ message: 'Song deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete song' });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Uploads directory: ${uploadsDir}`);
  console.log(`Songs directory: ${songsDir}`);
  
  // Initialize database
  await initializeDatabase();
}); 