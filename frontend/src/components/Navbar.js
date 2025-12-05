import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './Navbar.css';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications?limit=5&unreadOnly=true');
      setNotifications(response.data.notifications);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">
            <span className="logo-icon">🆘</span>
            <span>Disaster Community</span>
          </a>
        </div>

        <div className="navbar-links">
          <a href="/">Home</a>
          <a href="/alerts">Alerts</a>
          <a href="/report">Report Disaster</a>
          {user?.userType === 'researcher' && <a href="/dashboard">Dashboard</a>}
        </div>

        <div className="navbar-actions">
          <div className="notification-container">
            <button 
              className="notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </button>

            {showNotifications && (
              <div className="notification-dropdown">
                {notifications.length > 0 ? (
                  <>
                    {notifications.map(notif => (
                      <div key={notif._id} className="notification-item">
                        <p className="notif-title">{notif.title}</p>
                        <p className="notif-message">{notif.message}</p>
                        <small>{new Date(notif.createdAt).toLocaleString()}</small>
                      </div>
                    ))}
                    <a href="/notifications" className="view-all">View All</a>
                  </>
                ) : (
                  <p className="no-notifications">No new notifications</p>
                )}
              </div>
            )}
          </div>

          {user ? (
            <div className="user-menu">
              <span className="user-name">👤 {user.username}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <div className="auth-links">
              <a href="/login" className="btn-secondary">Login</a>
              <a href="/register" className="btn-primary">Sign Up</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
