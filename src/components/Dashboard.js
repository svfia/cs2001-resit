import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { wasteAPI } from '../services/api';
import AddWasteForm from './AddWasteForm';
import WeeklySummary from './WeeklySummary';
import EntryManager from './EntryManager';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    loadWeeklySummary();
  }, []);

  const loadWeeklySummary = async () => {
    try {
      setLoading(true);
      const response = await wasteAPI.getWeeklySummary();
      setSummary(response.data);
    } catch (error) {
      console.error('Error loading weekly summary:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEntryAdded = () => {
    loadWeeklySummary();
  };

  const handleEntryUpdated = () => {
    loadWeeklySummary();
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🌱 Plastic Waste Tracker</h1>
          <div className="user-info">
            <span>Welcome, {user?.username}!</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
            onClick={() => setActiveTab('summary')}
          >
            📊 Summary
          </button>
          <button
            className={`tab-btn ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            ➕ Add Entry
          </button>
          <button
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            ✏️ Manage Entries
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'summary' && (
            <WeeklySummary summary={summary} />
          )}
          
          {activeTab === 'add' && (
            <AddWasteForm onEntryAdded={handleEntryAdded} />
          )}
          
          {activeTab === 'manage' && (
            <EntryManager onEntryUpdated={handleEntryUpdated} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 