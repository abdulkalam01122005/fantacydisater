import React, { useState, useEffect } from 'react';
import api from '../services/api';
import AlertCard from '../components/AlertCard';
import './Home.css';

const Home = () => {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, active: 0, critical: 0 });

  useEffect(() => {
    fetchDisasters();
    fetchStats();
  }, []);

  const fetchDisasters = async () => {
    try {
      const response = await api.get('/disasters/list?limit=10&status=active');
      setDisasters(response.data.disasters);
    } catch (error) {
      console.error('Failed to fetch disasters:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get('/analytics/statistics');
      setStats({
        total: response.data.total,
        active: response.data.byStatus?.find(s => s._id === 'active')?.count || 0,
        critical: response.data.bySeverity?.find(s => s._id === 'critical')?.count || 0
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>🆘 Disaster Community</h1>
          <p>Real-time disaster alerts and community response</p>
          <div className="hero-buttons">
            <a href="/alerts" className="btn-primary-large">View Active Alerts</a>
            <a href="/report" className="btn-secondary-large">Report a Disaster</a>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-card critical">
          <div className="stat-icon">🔴</div>
          <div className="stat-info">
            <p className="stat-label">Critical Alerts</p>
            <p className="stat-number">{stats.critical}</p>
          </div>
        </div>
        <div className="stat-card active">
          <div className="stat-icon">🟡</div>
          <div className="stat-info">
            <p className="stat-label">Active Disasters</p>
            <p className="stat-number">{stats.active}</p>
          </div>
        </div>
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <p className="stat-label">Total Reports</p>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
      </div>

      <div className="alerts-section">
        <div className="section-header">
          <h2>Recent Disaster Alerts</h2>
          <a href="/alerts" className="view-all-link">View All →</a>
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading alerts...</p>
          </div>
        ) : disasters.length > 0 ? (
          <div className="alerts-grid">
            {disasters.map(disaster => (
              <AlertCard key={disaster._id} disaster={disaster} />
            ))}
          </div>
        ) : (
          <div className="no-data">
            <p>✅ No active disasters at the moment</p>
          </div>
        )}
      </div>

      <div className="features-section">
        <h2>Why Join Disaster Community?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Real-time Alerts</h3>
            <p>Get instant notifications about disasters in your area</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Location-Based</h3>
            <p>Receive alerts based on your location and preferences</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📸</div>
            <h3>Share Reports</h3>
            <p>Report disasters with photos and detailed information</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics</h3>
            <p>Access comprehensive disaster data and trends</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
