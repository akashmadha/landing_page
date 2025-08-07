# 🚀 Production Deployment Guide

## 📋 **DEPLOYMENT OVERVIEW**

### **What We're Deploying:**
- ✅ **Frontend**: React app (Vercel/Netlify)
- ✅ **Backend**: Node.js with MySQL (Railway/Render)
- ✅ **Database**: MySQL (PlanetScale/AWS RDS)
- ✅ **File Storage**: Cloud storage (AWS S3/Cloudinary)

---

## 🗄️ **MYSQL DATABASE SETUP**

### **Option 1: PlanetScale (Recommended - Free)**
```bash
# 1. Go to https://planetscale.com
# 2. Create free account
# 3. Create new database
# 4. Get connection string
```

### **Option 2: AWS RDS (Paid)**
```bash
# 1. Create MySQL RDS instance
# 2. Configure security groups
# 3. Get connection details
```

### **Option 3: Railway MySQL (Free)**
```bash
# 1. Railway provides MySQL add-on
# 2. Automatic connection setup
```

---

## 🔧 **BACKEND DEPLOYMENT (Railway)**

### **Step 1: Prepare Backend**
```bash
# 1. Update package.json
npm install mysql2 dotenv

# 2. Use server-prod.js instead of server.js
# 3. Create .env file with database credentials
```

### **Step 2: Deploy to Railway**
```bash
# 1. Go to https://railway.app
# 2. Connect GitHub repository
# 3. Add environment variables:
   PORT=3000
   JWT_SECRET=your-secure-secret-key
   DB_HOST=your-mysql-host
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=your-db-name
   DB_PORT=3306
```

### **Step 3: Update Frontend URLs**
```javascript
// Update all API calls to use Railway URL
const API_BASE = 'https://your-app.railway.app';
```

---

## 🌐 **FRONTEND DEPLOYMENT (Vercel)**

### **Step 1: Prepare Frontend**
```bash
# 1. Update API URLs in components
# 2. Build the project
npm run build
```

### **Step 2: Deploy to Vercel**
```bash
# 1. Go to https://vercel.com
# 2. Connect GitHub repository
# 3. Set environment variables:
   VITE_API_URL=https://your-backend.railway.app
```

---

## 📁 **FILE STORAGE (Cloud Storage)**

### **Option 1: AWS S3**
```bash
# 1. Create S3 bucket
# 2. Configure CORS
# 3. Update upload logic to use S3
```

### **Option 2: Cloudinary**
```bash
# 1. Create Cloudinary account
# 2. Get API credentials
# 3. Update upload logic
```

---

## 🔐 **ENVIRONMENT VARIABLES**

### **Backend (.env)**
```env
# Server
PORT=3000
JWT_SECRET=your-super-secure-jwt-secret

# Database
DB_HOST=your-mysql-host.com
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name
DB_PORT=3306

# File Storage (if using cloud storage)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_BUCKET_NAME=your-bucket-name
```

### **Frontend (.env)**
```env
VITE_API_URL=https://your-backend.railway.app
VITE_STORAGE_URL=https://your-storage-domain.com
```

---

## 🚀 **QUICK DEPLOYMENT STEPS**

### **1. Database Setup**
```bash
# Create MySQL database
# Get connection details
# Update environment variables
```

### **2. Backend Deployment**
```bash
# 1. Push code to GitHub
# 2. Connect to Railway
# 3. Add environment variables
# 4. Deploy
```

### **3. Frontend Deployment**
```bash
# 1. Update API URLs
# 2. Push to GitHub
# 3. Deploy to Vercel
# 4. Set environment variables
```

### **4. Test Deployment**
```bash
# 1. Test login: admin/password
# 2. Test file upload
# 3. Test admin dashboard
# 4. Verify data persistence
```

---

## 📊 **DATABASE SCHEMA**

### **Users Table**
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Songs Table**
```sql
CREATE TABLE songs (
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
);
```

---

## 🔧 **PRODUCTION CHECKLIST**

- ✅ **Database**: MySQL setup with persistent storage
- ✅ **Authentication**: JWT with secure secret
- ✅ **File Upload**: Cloud storage configured
- ✅ **CORS**: Properly configured for production domains
- ✅ **Environment Variables**: All secrets properly set
- ✅ **SSL**: HTTPS enabled
- ✅ **Error Handling**: Proper error responses
- ✅ **Logging**: Production logging configured
- ✅ **Monitoring**: Health checks implemented

---

## 🆘 **TROUBLESHOOTING**

### **Common Issues:**
1. **Database Connection**: Check credentials and network access
2. **CORS Errors**: Verify frontend URL in backend CORS config
3. **File Upload**: Check storage permissions and quotas
4. **Authentication**: Verify JWT secret is set correctly

### **Debug Commands:**
```bash
# Check database connection
mysql -h your-host -u your-user -p your-database

# Check server logs
railway logs

# Test API endpoints
curl https://your-api.railway.app/api/health
```

---

## 💰 **COST ESTIMATE**

### **Free Tier (Recommended for Start):**
- **Railway**: $5/month (free tier available)
- **Vercel**: Free
- **PlanetScale**: Free (up to 1GB)
- **Total**: ~$5/month

### **Paid Tier (For Growth):**
- **Railway**: $20/month
- **Vercel**: $20/month
- **AWS RDS**: $15/month
- **AWS S3**: $1-5/month
- **Total**: ~$60/month

---

## 🎯 **NEXT STEPS**

1. **Choose Database Provider** (PlanetScale recommended)
2. **Deploy Backend** to Railway
3. **Deploy Frontend** to Vercel
4. **Configure File Storage** (AWS S3/Cloudinary)
5. **Test Everything** thoroughly
6. **Monitor Performance** and costs
7. **Scale as Needed**

Your website will be live and fully functional with persistent data storage! 🎉 