# Environment Configuration Guide

## Backend Environment Variables (.env)

### Required Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/disaster-community

# For MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/disaster-community?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_key_change_this_in_production_use_a_long_random_string
JWT_EXPIRE=7d
```

### Optional Variables

```env
# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Email Configuration (for future use)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# AWS S3 (for file uploads)
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET=disaster-community-bucket
AWS_REGION=us-east-1

# Redis (for caching and real-time features)
REDIS_URL=redis://localhost:6379

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Frontend Environment Variables (.env)

### Required Variables

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000

# Map Configuration (for future map features)
REACT_APP_MAPBOX_TOKEN=your_mapbox_token
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Build Configuration

```env
# Build Variables
GENERATE_SOURCEMAP=false
REACT_APP_VERSION=1.0.0
REACT_APP_ENV=development
```

## Production Configuration

### Backend Production (.env.production)

```env
PORT=5000
NODE_ENV=production

# Use MongoDB Atlas or managed database
MONGODB_URI=mongodb+srv://prod_user:prod_password@cluster.mongodb.net/disaster-community-prod

# Strong JWT secret (use 32+ character random string)
JWT_SECRET=your_very_long_random_secret_key_with_32_characters_or_more
JWT_EXPIRE=7d

# Production CORS
CORS_ORIGIN=https://yourdomain.com

# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your_app_specific_password

# AWS S3 for file uploads
AWS_ACCESS_KEY_ID=your_production_key
AWS_SECRET_ACCESS_KEY=your_production_secret
AWS_S3_BUCKET=disaster-community-prod
AWS_REGION=us-east-1

# Redis for caching
REDIS_URL=redis://redis-server:6379

# Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

### Frontend Production (.env.production)

```env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_SOCKET_URL=https://api.yourdomain.com

# Maps
REACT_APP_MAPBOX_TOKEN=your_production_mapbox_token
REACT_APP_GOOGLE_MAPS_API_KEY=your_production_google_maps_key

# Build
GENERATE_SOURCEMAP=false
REACT_APP_VERSION=1.0.0
REACT_APP_ENV=production

# Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=your_ga_id
```

## Security Best Practices

### Generating JWT Secret

```bash
# On macOS/Linux:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# On Windows PowerShell:
$([Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString() + (New-Guid).ToString())))

# Using OpenSSL:
openssl rand -hex 32
```

### Environment Variable Safety

1. **Never commit .env files to git**
   - Add to `.gitignore`: `*.env*`
   
2. **Use different secrets for each environment**
   - Development: Use local/test values
   - Staging: Use staging credentials
   - Production: Use strong, unique values

3. **Rotate secrets periodically**
   - Change JWT secrets every 3-6 months
   - Update database passwords quarterly

4. **Access Control**
   - Limit who has access to production .env files
   - Use environment variable management services

## MongoDB Setup

### Local Installation

```bash
# Windows (using choco)
choco install mongodb-community

# macOS (using brew)
brew tap mongodb/brew
brew install mongodb-community

# Linux (Ubuntu)
sudo apt-get install -y mongodb
```

### MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a project and cluster
4. Get connection string
5. Update `MONGODB_URI` in .env

Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database-name?retryWrites=true&w=majority`

## Redis Setup (Optional)

### Local Installation

```bash
# Windows (using choco)
choco install redis-64

# macOS (using brew)
brew install redis

# Linux (Ubuntu)
sudo apt-get install -y redis-server
```

### Cloud Redis

Use services like:
- Redis Cloud: https://redis.com/cloud/
- AWS ElastiCache
- Heroku Redis

## Database Initialization

### Create Indexes

```javascript
// Run in MongoDB console
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ location: "2dsphere" })
db.disasters.createIndex({ location: "2dsphere" })
db.disasters.createIndex({ type: 1, createdAt: -1 })
db.notifications.createIndex({ recipient: 1, createdAt: -1 })
```

## Verifying Setup

### Check Backend

```bash
curl http://localhost:5000/api/health
# Should return: {"status":"OK","timestamp":"2024-01-01T00:00:00.000Z"}
```

### Check Frontend

Navigate to `http://localhost:3000` in browser

### Check Database

```bash
# MongoDB shell
mongo
use disaster-community
db.users.count()
```

## Troubleshooting

### Port Already in Use

```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### CORS Errors

Update `CORS_ORIGIN` in backend .env to match frontend URL

### Database Connection Failed

1. Check MongoDB is running
2. Verify connection string
3. Check username/password if using auth
4. Check network connection for Atlas

### Missing Environment Variables

Restart both frontend and backend after adding new .env variables

---

For more help, check the main README.md or QUICK_START.md
