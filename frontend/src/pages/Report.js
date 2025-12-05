import React, { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Report.css';

const Report = () => {
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'other',
    severity: 'medium',
    latitude: '',
    longitude: '',
    address: '',
    affectedPeople: 0,
    casualties: 0,
    damageEstimate: '',
    mediaUrls: []
  });

  if (!user) {
    return (
      <div className="report-page">
        <div className="not-logged-in">
          <h2>🔐 Sign in to Report</h2>
          <p>You need to be logged in to report a disaster.</p>
          <a href="/login" className="btn-primary-large">Login Now</a>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/disasters/report', {
        ...formData,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        affectedPeople: parseInt(formData.affectedPeople),
        casualties: parseInt(formData.casualties)
      });

      setSuccess(true);
      setFormData({
        title: '',
        description: '',
        type: 'other',
        severity: 'medium',
        latitude: '',
        longitude: '',
        address: '',
        affectedPeople: 0,
        casualties: 0,
        damageEstimate: '',
        mediaUrls: []
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to report disaster:', error);
      alert('Failed to report disaster. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">
      <div className="report-header">
        <h1>📢 Report a Disaster</h1>
        <p>Help the community by reporting disasters in your area</p>
      </div>

      <div className="report-container">
        <form className="report-form" onSubmit={handleSubmit}>
          {success && (
            <div className="success-message">
              ✅ Disaster reported successfully! Thank you for helping the community.
            </div>
          )}

          <div className="form-section">
            <h3>📋 Basic Information</h3>

            <div className="form-group">
              <label>Disaster Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Flash Flooding Downtown"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Disaster Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="earthquake">Earthquake</option>
                  <option value="flood">Flood</option>
                  <option value="hurricane">Hurricane</option>
                  <option value="wildfire">Wildfire</option>
                  <option value="tornado">Tornado</option>
                  <option value="tsunami">Tsunami</option>
                  <option value="landslide">Landslide</option>
                  <option value="drought">Drought</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Severity Level *</label>
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  required
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what's happening..."
                rows="4"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>📍 Location Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Latitude *</label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  placeholder="e.g., 40.7128"
                  step="0.0001"
                  required
                />
              </div>

              <div className="form-group">
                <label>Longitude *</label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  placeholder="e.g., -74.0060"
                  step="0.0001"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street address or location name"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>📊 Impact Assessment</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Affected People</label>
                <input
                  type="number"
                  name="affectedPeople"
                  value={formData.affectedPeople}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Casualties</label>
                <input
                  type="number"
                  name="casualties"
                  value={formData.casualties}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Damage Estimate</label>
              <input
                type="text"
                name="damageEstimate"
                value={formData.damageEstimate}
                onChange={handleChange}
                placeholder="e.g., High structural damage"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>📸 Media URLs</h3>
            <p className="form-hint">Add image URLs separated by commas (optional)</p>
            <div className="form-group">
              <input
                type="text"
                placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                onChange={(e) => setFormData({
                  ...formData,
                  mediaUrls: e.target.value.split(',').map(url => url.trim())
                })}
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : '📤 Report Disaster'}
          </button>
        </form>

        <aside className="report-sidebar">
          <div className="info-box">
            <h4>📌 Tips for Reporting</h4>
            <ul>
              <li>Be as accurate as possible with location</li>
              <li>Include relevant details and observations</li>
              <li>Add photos to help others understand the situation</li>
              <li>Update the report if situation changes</li>
              <li>Your report helps save lives</li>
            </ul>
          </div>

          <div className="info-box safety">
            <h4>⚠️ Safety First</h4>
            <p>Do not put yourself in danger to report. Report from a safe location.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Report;
