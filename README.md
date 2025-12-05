# 🆘 Disaster Community - Complete Platform

A comprehensive web platform for real-time disaster reporting, community alerts, and data analytics. Built with modern technologies for responsiveness, accessibility, and intuitive user experience.

## 🌟 Features

### 🔔 Real-time Alerts
- Live disaster alerts with location-based notifications
- Multiple disaster types detection (earthquake, flood, hurricane, wildfire, tornado, tsunami, landslide, drought)
- Severity classification system
- WebSocket-based real-time updates

### 📍 Disaster Reporting
- User-friendly form for reporting disasters
- Location tracking with latitude/longitude
- Media upload support (images)
- Detailed impact assessment (affected people, casualties, damage estimation)
- Status tracking (active, ongoing, resolved)

### 👥 Community Features
- User registration (reporters and researchers)
- Location-based alert broadcasting
- Push notifications
- User preferences management
- Real-time notifications dashboard

### 📊 Researcher Dashboard
- Comprehensive analytics and statistics
- Interactive charts and graphs
  - Disaster trends over time
  - Distribution by type and severity
  - Status breakdown
- Data filtering and analysis
- CSV export functionality
- Key insights and metrics

### 🎨 Design
- **Responsive**: Fully responsive design for desktop, tablet, and mobile
- **Accessible**: WCAG compliant with semantic HTML
- **Colorful**: Modern gradient backgrounds and vibrant UI
- **User-Friendly**: Intuitive navigation and clean interface
- **Fast**: Optimized performance

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Real-time**: Socket.io
- **Authentication**: JWT (JSON Web Tokens)
- **File Handling**: Multer

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **Charts**: Chart.js with react-chartjs-2
- **HTTP Client**: Axios
- **Real-time**: Socket.io Client
- **Icons**: React Icons
- **Date Handling**: date-fns

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/disaster-community
JWT_SECRET=your_super_secret_key_change_this_in_production
NODE_ENV=development
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will automatically open at `http://localhost:3000`

## 🚀 Getting Started

### 1. Create an Account
- Visit the sign-up page
- Choose between "Reporter" or "Researcher" role
- Enter your location (latitude/longitude)
- Create your account

### 2. Report a Disaster (Reporters)
- Navigate to "Report Disaster"
- Fill in disaster details (type, severity, location)
- Add description and media links
- Submit the report
- Community members will receive alerts

### 3. View Live Alerts
- Go to "Alerts" page
- Filter by type, severity, or status
- Click on any alert for details
- Receive real-time notifications

### 4. Access Analytics (Researchers)
- Login as a researcher
- Navigate to "Dashboard"
- View comprehensive statistics and trends
- Export data as CSV for further analysis
- Analyze disaster patterns

## 📁 Project Structure

```
disaster-community/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Disaster.js
│   │   ├── Notification.js
│   │   └── Response.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── disasterController.js
│   │   ├── notificationController.js
│   │   └── analyticsController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── disasters.js
│   │   ├── notifications.js
│   │   └── analytics.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── AlertCard.js
    │   │   └── Footer.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Alerts.js
    │   │   ├── Report.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── package.json
    └── .env
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/location` - Update user location

### Disasters
- `POST /api/disasters/report` - Report new disaster
- `GET /api/disasters/list` - Get disasters with filters
- `GET /api/disasters/:id` - Get disaster details
- `PUT /api/disasters/:id` - Update disaster
- `DELETE /api/disasters/:id` - Delete disaster

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

### Analytics (Researcher Only)
- `GET /api/analytics/statistics` - Get disaster statistics
- `GET /api/analytics/trends` - Get disaster trends
- `GET /api/analytics/export` - Export data (CSV/JSON)

## 🔐 Security

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes requiring authentication
- Role-based access control
- CORS enabled
- Environment variables for sensitive data

## 📱 Responsive Design

The platform is fully responsive with breakpoints for:
- Desktop: 1024px and up
- Tablet: 768px to 1023px
- Mobile: Below 768px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 🎨 Color Scheme

- **Primary**: #FF6B6B (Red)
- **Secondary**: #4ECDC4 (Teal)
- **Accent**: #FFE66D (Yellow)
- **Dark**: #2C3E50 (Dark Blue)
- **Light**: #ECF0F1 (Light Gray)
- **Success**: #27AE60 (Green)
- **Warning**: #F39C12 (Orange)
- **Danger**: #E74C3C (Red)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Support

For issues, questions, or suggestions:
- Email: info@disastercommunity.com
- GitHub Issues: [Create an issue]
- Phone: +1 (555) 123-4567

## 🌍 Stay Safe

- **Emergency Services**: In case of actual emergency, always contact local emergency services
- **Safety First**: Never put yourself in danger to report a disaster
- **Accurate Information**: Please provide accurate and truthful reports
- **Community Help**: Help others by sharing relevant information

---

**Disaster Community** - Because community response saves lives 🆘
