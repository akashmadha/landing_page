# MusicLab - Personal Song Website

A modern, professional music website with authentication, file upload capabilities, and a beautiful UI designed for showcasing your musical creations.

## Features

### 🎵 Music-Focused Design
- Interactive music player with audio visualization
- Featured songs showcase with play counts and genres
- Curated playlists with mood-based organization
- Professional dark theme with glassmorphism effects

### 🔐 Authentication System
- Secure login/logout functionality
- JWT token-based authentication
- Protected admin routes
- User session management

### 📁 File Upload System
- Drag-and-drop audio file upload
- Audio file type validation (MP3, WAV, OGG, M4A, AAC, FLAC)
- 50MB file size limit
- Progress tracking during upload
- Server-side file storage in organized folders

### 👨‍💼 Admin Dashboard
- Complete song management interface
- List all uploaded songs with details
- Search and filter functionality
- Play songs directly in the dashboard
- Delete songs with confirmation
- Download songs
- Upload new songs with metadata
- Real-time file management

### 🌐 Global Accessibility
- Responsive design for all devices
- CORS-enabled backend for cross-origin requests
- Ready for deployment to cloud platforms

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **GSAP** for smooth animations
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **Multer** for file upload handling
- **bcryptjs** for password hashing
- **jsonwebtoken** for authentication
- **express-validator** for input validation
- **CORS** for cross-origin requests

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server:**
   ```bash
   npm start
   # or for development with auto-restart:
   npm run dev
   ```

The backend will run on `http://localhost:3002` (default in this repo)

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd Front-end
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API base (optional):**
   Create a `.env` file in `Front-end/` and set:
   
   ```env
   VITE_API_BASE_URL=http://localhost:3002
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## Authentication

### Demo Credentials
- **Username:** `admin`
- **Password:** `password`

### How to Login
1. Click the "Login" button in the navbar
2. Enter the demo credentials above
3. Once logged in, you'll see your username and an "Admin" button
4. Click "Admin" to access the admin dashboard at `http://localhost:5173/admin`

## File Upload

### Supported Audio Formats
- MP3 (.mp3)
- WAV (.wav)
- OGG (.ogg)
- M4A (.m4a)
- AAC (.aac)
- FLAC (.flac)

### Upload Process
1. Login to your account
2. Navigate to the admin dashboard at `http://localhost:5173/admin`
3. Click "Upload Song" to show the upload form
4. Fill in song details (title, artist, duration) or leave blank for auto-detection
5. Drag and drop an audio file or click to browse
6. The file will be validated and uploaded to the server
7. Upload progress is displayed in real-time
8. Success/error messages are shown accordingly
9. Uploaded songs appear in the admin dashboard list

## File Storage

Uploaded songs are stored in:
```
Backend/uploads/songs/
```

Files are automatically organized with unique names to prevent conflicts.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration (for future use)

### Songs
- `GET /api/songs` - Get all songs
- `POST /api/songs/upload` - Upload new song (protected)
- `DELETE /api/songs/:id` - Delete song (protected)

### Health Check
- `GET /api/health` - Server status

## Deployment

### Backend Deployment
The backend is ready for deployment to platforms like:
- **Heroku**
- **Railway**
- **Render**
- **Vercel** (with serverless functions)

Set the `PORT` environment variable for production deployment.

### Frontend Deployment
The frontend can be deployed to:
- **Vercel**
- **Netlify**
- **GitHub Pages**

### Environment Variables
For production, set these environment variables:
```env
PORT=3001
JWT_SECRET=your-secure-secret-key
```

## Security Features

- **JWT Authentication** with token expiration
- **Password Hashing** using bcrypt
- **File Type Validation** for audio files only
- **File Size Limits** to prevent abuse
- **CORS Configuration** for secure cross-origin requests
- **Input Validation** using express-validator

## Project Structure

```
landing_page/
├── Backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── uploads/           # Uploaded files storage
│       └── songs/         # Audio files
└── Front-end/
    ├── src/
    │   ├── components/    # React components
    │   ├── pages/         # Page components
    │   └── App.tsx        # Main app component
    └── package.json       # Frontend dependencies
```

## Development

### Adding New Features
1. Backend: Add new routes in `server.js`
2. Frontend: Create new components in `src/components/`
3. Update routing in `App.tsx` if needed

### Styling
- Use Tailwind CSS classes for styling
- Follow the established color scheme: `rgb(50, 96, 168)`
- Maintain glassmorphism effects with `bg-white/10 backdrop-blur-lg`

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend is running on port 3001
   - Check that CORS is properly configured

2. **File Upload Fails**
   - Verify file type is supported
   - Check file size is under 50MB
   - Ensure you're logged in

3. **Authentication Issues**
   - Clear browser storage and try again
   - Verify JWT token is valid
   - Check backend is running

### Getting Help
- Check the browser console for frontend errors
- Check the terminal for backend errors
- Verify all dependencies are installed
- Ensure both servers are running

## License

This project is open source and available under the MIT License. 