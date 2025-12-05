import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30');

  useEffect(() => {
    fetchDashboardData();
  }, [dateRange]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, trendsRes] = await Promise.all([
        api.get('/analytics/statistics'),
        api.get(`/analytics/trends?days=${dateRange}`)
      ]);

      setStats(statsRes.data);
      setTrends(trendsRes.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/analytics/export?format=csv');
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'disasters_export.csv');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error('Failed to export data:', error);
    }
  };

  if (!user || user.userType !== 'researcher') {
    return (
      <div className="dashboard-page">
        <div className="access-denied">
          <h2>🔐 Access Denied</h2>
          <p>This page is only accessible to researchers.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const typeData = {
    labels: stats?.byType.map(t => t._id) || [],
    datasets: [{
      label: 'Disasters by Type',
      data: stats?.byType.map(t => t.count) || [],
      backgroundColor: [
        '#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181',
        '#AA96DA', '#FCBAD3', '#A8DADC'
      ]
    }]
  };

  const severityData = {
    labels: stats?.bySeverity.map(s => s._id) || [],
    datasets: [{
      label: 'Disasters by Severity',
      data: stats?.bySeverity.map(s => s.count) || [],
      backgroundColor: ['#27AE60', '#F39C12', '#E74C3C', '#C0392B']
    }]
  };

  const trendData = {
    labels: trends?.map(t => t._id.date) || [],
    datasets: (stats?.byType || []).map((type, idx) => ({
      label: type._id,
      data: trends?.filter(t => t._id.type === type._id).map(t => t.count) || [],
      borderColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181'][idx % 5],
      backgroundColor: ['rgba(255,107,107,0.1)', 'rgba(78,205,196,0.1)', 'rgba(255,230,109,0.1)', 'rgba(149,225,211,0.1)', 'rgba(243,129,129,0.1)'][idx % 5],
      tension: 0.4
    }))
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>📊 Researcher Dashboard</h1>
        <p>Comprehensive disaster analytics and insights</p>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-toolbar">
          <div className="date-filter">
            <label>Date Range (Days):</label>
            <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="365">Last Year</option>
            </select>
          </div>
          <button className="export-btn" onClick={handleExport}>
            📥 Export Data (CSV)
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-box-header">Total Disasters</div>
            <div className="stat-box-value">{stats?.total}</div>
            <div className="stat-box-info">Reported incidents</div>
          </div>

          <div className="stat-box">
            <div className="stat-box-header">Affected People</div>
            <div className="stat-box-value">{stats?.totalAffected?.toLocaleString()}</div>
            <div className="stat-box-info">Total impact</div>
          </div>

          <div className="stat-box">
            <div className="stat-box-header">Casualties</div>
            <div className="stat-box-value">{stats?.totalCasualties}</div>
            <div className="stat-box-info">Lives lost</div>
          </div>

          <div className="stat-box">
            <div className="stat-box-header">Active Disasters</div>
            <div className="stat-box-value">{stats?.byStatus?.find(s => s._id === 'active')?.count || 0}</div>
            <div className="stat-box-info">In progress</div>
          </div>
        </div>

        <div className="charts-grid">
          <div className="chart-card">
            <h3>📈 Disasters Over Time</h3>
            <Line data={trendData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>

          <div className="chart-card">
            <h3>🔴 Disasters by Type</h3>
            <Doughnut data={typeData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>

          <div className="chart-card">
            <h3>⚠️ Severity Distribution</h3>
            <Doughnut data={severityData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>

          <div className="chart-card">
            <h3>📊 Status Breakdown</h3>
            <Bar
              data={{
                labels: stats?.byStatus.map(s => s._id) || [],
                datasets: [{
                  label: 'Count',
                  data: stats?.byStatus.map(s => s.count) || [],
                  backgroundColor: ['#4ECDC4', '#F39C12', '#27AE60']
                }]
              }}
              options={{ responsive: true, maintainAspectRatio: true }}
            />
          </div>
        </div>

        <div className="insights-section">
          <h3>💡 Key Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <span className="insight-icon">🏆</span>
              <div>
                <p className="insight-label">Most Common Disaster</p>
                <p className="insight-value">
                  {stats?.byType[0]?._id || 'N/A'} ({stats?.byType[0]?.count || 0})
                </p>
              </div>
            </div>

            <div className="insight-card">
              <span className="insight-icon">⚡</span>
              <div>
                <p className="insight-label">Most Severe Category</p>
                <p className="insight-value">
                  {stats?.bySeverity.find(s => s._id === 'critical')?._id || 'None'} (
                  {stats?.bySeverity.find(s => s._id === 'critical')?.count || 0})
                </p>
              </div>
            </div>

            <div className="insight-card">
              <span className="insight-icon">📍</span>
              <div>
                <p className="insight-label">Average Affected</p>
                <p className="insight-value">
                  {Math.round((stats?.totalAffected || 0) / (stats?.total || 1))} per incident
                </p>
              </div>
            </div>

            <div className="insight-card">
              <span className="insight-icon">🎯</span>
              <div>
                <p className="insight-label">Status Distribution</p>
                <p className="insight-value">
                  {stats?.byStatus.find(s => s._id === 'active')?.count || 0} active
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
