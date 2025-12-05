import React, { useState, useEffect } from 'react';
import api from '../services/api';
import AlertCard from '../components/AlertCard';
import './Alerts.css';

const Alerts = () => {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    severity: '',
    status: ''
  });

  useEffect(() => {
    fetchDisasters();
  }, [filters]);

  const fetchDisasters = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.type) params.append('type', filters.type);
      if (filters.severity) params.append('severity', filters.severity);
      if (filters.status) params.append('status', filters.status);
      params.append('limit', '100');

      const response = await api.get(`/disasters/list?${params}`);
      setDisasters(response.data.disasters);
    } catch (error) {
      console.error('Failed to fetch disasters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
  };

  const disasterTypes = ['earthquake', 'flood', 'hurricane', 'wildfire', 'tornado', 'tsunami', 'landslide', 'drought'];
  const severities = ['low', 'medium', 'high', 'critical'];
  const statuses = ['active', 'ongoing', 'resolved'];

  return (
    <div className="alerts-page">
      <div className="alerts-header">
        <h1>🚨 Live Disaster Alerts</h1>
        <p>Stay informed about disasters happening around the world</p>
      </div>

      <div className="alerts-container">
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Disaster Type</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <option value="">All Types</option>
              {disasterTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Severity</label>
            <select
              value={filters.severity}
              onChange={(e) => handleFilterChange('severity', e.target.value)}
            >
              <option value="">All Levels</option>
              {severities.map(sev => (
                <option key={sev} value={sev}>{sev}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              {statuses.map(stat => (
                <option key={stat} value={stat}>{stat}</option>
              ))}
            </select>
          </div>

          <button 
            className="clear-filters-btn"
            onClick={() => setFilters({ type: '', severity: '', status: '' })}
          >
            Clear Filters
          </button>
        </aside>

        <main className="alerts-main">
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Loading alerts...</p>
            </div>
          ) : disasters.length > 0 ? (
            <>
              <div className="alerts-count">
                Showing {disasters.length} alert{disasters.length !== 1 ? 's' : ''}
              </div>
              <div className="alerts-list">
                {disasters.map(disaster => (
                  <AlertCard key={disaster._id} disaster={disaster} />
                ))}
              </div>
            </>
          ) : (
            <div className="no-alerts">
              <p>✅ No disasters match your filters</p>
              <small>Check back soon for updates</small>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Alerts;
