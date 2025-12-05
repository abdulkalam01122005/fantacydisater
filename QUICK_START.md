# Disaster Community - Quick Start Guide

## 🚀 Quick Installation & Running

### Option 1: Using Terminal Commands

#### Windows PowerShell:

```powershell
# Navigate to project directory
cd "c:\Users\kalam\OneDrive\Desktop\web 4\disaster-community"

# Setup Backend
cd backend
npm install
# Update .env with your MongoDB connection
# Then start the backend:
npm start

# In another terminal window:
# Setup Frontend
cd frontend
npm install
npm start
```

#### macOS/Linux:

```bash
cd ~/Desktop/disaster-community

# Setup Backend
cd backend
npm install
npm start

# In another terminal:
cd frontend
npm install
npm start
```

### Option 2: Using Docker (Optional)

Create a `docker-compose.yml` in the project root:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/disaster-community
      - JWT_SECRET=your_secret_key
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

Then run: `docker-compose up`

## 🔑 Default Test Credentials

After starting the application, you can test with these credentials:

**Researcher Account:**
- Email: researcher@test.com
- Password: password123
- Type: Researcher

**Reporter Account:**
- Email: reporter@test.com
- Password: password123
- Type: Reporter

## 📍 Test Locations

Common test coordinates you can use:

- **New York**: Lat: 40.7128, Long: -74.0060
- **London**: Lat: 51.5074, Long: -0.1278
- **Tokyo**: Lat: 35.6762, Long: 139.6503
- **Sydney**: Lat: -33.8688, Long: 151.2093
- **Paris**: Lat: 48.8566, Long: 2.3522

## 🧪 Testing Workflow

### 1. Create Test Accounts
- Visit `http://localhost:3000/register`
- Create both reporter and researcher accounts
- Use different email addresses

### 2. Report a Disaster
- Login as a reporter
- Go to "Report Disaster"
- Fill in all fields with test data
- Submit the report

### 3. View Alerts
- Go to "Alerts" page
- See the reported disaster
- Test filters (by type, severity, status)

### 4. Check Dashboard
- Login as a researcher
- Visit "Dashboard"
- View charts and analytics
- Export data as CSV

### 5. Test Notifications
- Login another account
- See notifications for new disasters
- Mark as read
- Manage notification preferences

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Same for port 3000 (frontend)
```

### MongoDB Connection Failed
- Ensure MongoDB is running
- Check connection string in `.env`
- For local MongoDB: `mongodb://localhost:27017/disaster-community`
- For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/database-name`

### CORS Errors
- Ensure backend is running on `http://localhost:5000`
- Check frontend proxy setting in `package.json`: `"proxy": "http://localhost:5000"`

### Dependencies Issues
```bash
# Clear node modules and reinstall
rm -r node_modules package-lock.json
npm install

# Or use yarn
yarn install --force
```

## 📊 Sample Data for Testing

Use these disaster types for testing:
- earthquake
- flood
- hurricane
- wildfire
- tornado
- tsunami
- landslide
- drought

Severity levels:
- low
- medium
- high
- critical

Status values:
- active
- ongoing
- resolved

## 🎯 Key Features to Test

- [ ] User registration (reporter and researcher)
- [ ] User login/logout
- [ ] Report disaster with all fields
- [ ] View disasters with filters
- [ ] Real-time notifications
- [ ] View notifications dashboard
- [ ] Researcher dashboard with charts
- [ ] Data export functionality
- [ ] Responsive design on different screen sizes
- [ ] Location-based filtering

## 📱 Mobile Testing

To test on mobile:

1. Find your computer's IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - macOS/Linux: `ifconfig` (look for inet address)

2. On mobile, navigate to: `http://YOUR_IP:3000`

3. Backend API: `http://YOUR_IP:5000/api`

## 🚀 Production Deployment

### Deployment to Heroku

1. Create Heroku account and install CLI
2. Create `Procfile` in backend:
   ```
   web: npm start
   ```

3. Deploy:
   ```bash
   heroku create disaster-community-backend
   heroku config:set JWT_SECRET=your_production_secret
   git push heroku main
   ```

### Deployment to Vercel (Frontend)

```bash
npm install -g vercel
vercel
```

## 🔒 Security Checklist

Before production:
- [ ] Change JWT_SECRET to a strong random string
- [ ] Use environment variables for all sensitive data
- [ ] Enable HTTPS
- [ ] Set up rate limiting
- [ ] Add input validation
- [ ] Enable CORS only for trusted origins
- [ ] Use MongoDB with authentication
- [ ] Set up backup strategy

## 📞 Support

For issues:
1. Check the README.md for detailed documentation
2. Review logs in terminal
3. Check browser console for frontend errors
4. Verify all services are running

---

Happy testing! 🎉
