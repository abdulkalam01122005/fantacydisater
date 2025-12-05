import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './AlertCard.css';

const AlertCard = ({ disaster, onUpdate }) => {
  const getSeverityColor = (severity) => {
    const colors = {
      low: '#27AE60',
      medium: '#F39C12',
      high: '#E74C3C',
      critical: '#C0392B'
    };
    return colors[severity] || '#3498DB';
  };

  const getTypeIcon = (type) => {
    const icons = {
      earthquake: '🌍',
      flood: '💧',
      hurricane: '🌀',
      wildfire: '🔥',
      tornado: '⛈️',
      tsunami: '🌊',
      landslide: '⛏️',
      drought: '🏜️',
      other: '⚠️'
    };
    return icons[type] || '⚠️';
  };

  return (
    <div className="alert-card" style={{ borderLeft: `5px solid ${getSeverityColor(disaster.severity)}` }}>
      <div className="alert-header">
        <div className="alert-title">
          <span className="alert-icon">{getTypeIcon(disaster.type)}</span>
          <div>
            <h3>{disaster.title}</h3>
            <p className="alert-type">{disaster.type.toUpperCase()}</p>
          </div>
        </div>
        <span className="severity-badge" style={{ backgroundColor: getSeverityColor(disaster.severity) }}>
          {disaster.severity.toUpperCase()}
        </span>
      </div>

      <div className="alert-body">
        {disaster.description && (
          <p className="alert-description">{disaster.description}</p>
        )}

        <div className="alert-stats">
          <div className="stat">
            <span className="stat-label">Affected</span>
            <span className="stat-value">{disaster.affectedPeople}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Casualties</span>
            <span className="stat-value">{disaster.casualties}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Status</span>
            <span className="stat-value">{disaster.status}</span>
          </div>
        </div>

        {disaster.address && (
          <p className="alert-location">📍 {disaster.address}</p>
        )}

        {disaster.mediaUrls && disaster.mediaUrls.length > 0 && (
          <div className="alert-media">
            {disaster.mediaUrls.map((url, idx) => (
              <img key={idx} src={url} alt="Disaster" />
            ))}
          </div>
        )}
      </div>

      <div className="alert-footer">
        <small>Reported by: {disaster.reportedByName} • {new Date(disaster.createdAt).toLocaleDateString()}</small>
      </div>
    </div>
  );
};

export default AlertCard;
