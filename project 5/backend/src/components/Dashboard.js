import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { wasteAPI } from '../services/api';
import AddWasteForm from './AddWasteForm';
import WeeklySummary from './WeeklySummary';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchWeeklySummary();
  }, []);

  const fetchWeeklySummary = async () => {
    try {
      setLoading(true);
      const response = await wasteAPI.getWeeklySummary();
      setSummary(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load weekly summary');
      console.error('Error fetching summary:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleWasteAdded = () => {
    setShowAddForm(false);
    fetchWeeklySummary();
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>🌱 Plastic Waste Tracker</h1>
            <p>Welcome back, {user?.username}!</p>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Weekly Summary</h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn btn-primary"
              >
                + Add Waste Entry
              </button>
            </div>
            
            {error && <div className="alert alert-error">{error}</div>}
            
            {summary && <WeeklySummary summary={summary} />}
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <button
                onClick={() => setShowAddForm(true)}
                className="quick-action-btn"
              >
                <span className="action-icon">📝</span>
                <span>Add New Entry</span>
              </button>
              <button
                onClick={fetchWeeklySummary}
                className="quick-action-btn"
              >
                <span className="action-icon">🔄</span>
                <span>Refresh Data</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {showAddForm && (
        <AddWasteForm
          onClose={() => setShowAddForm(false)}
          onWasteAdded={handleWasteAdded}
        />
      )}
    </div>
  );
};

export default Dashboard; 