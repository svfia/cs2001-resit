import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import './WeeklySummary.css';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const WeeklySummary = ({ summary }) => {
  const { totalGrams, categoryBreakdown, trend, tip } = summary;

  const formatGrams = (grams) => {
    if (grams >= 1000) {
      return `${(grams / 1000).toFixed(1)} kg`;
    }
    return `${grams.toFixed(1)} g`;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Bottle': '#FF6B6B',
      'Bag': '#4ECDC4',
      'Wrapper': '#45B7D1',
      'Container': '#96CEB4',
      'Straw': '#FFEAA7',
      'Cup': '#DDA0DD',
      'Other': '#A8E6CF'
    };
    return colors[category] || '#A8E6CF';
  };

  const chartData = {
    labels: Object.keys(categoryBreakdown),
    datasets: [
      {
        data: Object.values(categoryBreakdown),
        backgroundColor: Object.keys(categoryBreakdown).map(getCategoryColor),
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const barData = {
    labels: Object.keys(categoryBreakdown),
    datasets: [
      {
        label: 'Grams',
        data: Object.values(categoryBreakdown),
        backgroundColor: Object.keys(categoryBreakdown).map(getCategoryColor),
        borderColor: Object.keys(categoryBreakdown).map(getCategoryColor),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Grams',
        },
      },
    },
  };

  return (
    <div className="weekly-summary">
      <div className="summary-stats">
        <div className="stat-card">
          <div className="stat-value">{formatGrams(totalGrams)}</div>
          <div className="stat-label">Total Waste</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{Object.keys(categoryBreakdown).length}</div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-value trend">{trend}</div>
          <div className="stat-label">vs Last Week</div>
        </div>
      </div>

      <div className="summary-charts">
        <div className="chart-container">
          <h3>Category Breakdown</h3>
          <div className="chart-wrapper">
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3>Category Comparison</h3>
          <div className="chart-wrapper">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="summary-tip">
        <div className="tip-header">
          <span className="tip-icon">💡</span>
          <h3>Sustainability Tip</h3>
        </div>
        <p>{tip}</p>
      </div>

      <div className="category-details">
        <h3>Category Details</h3>
        <div className="category-list">
          {Object.entries(categoryBreakdown).map(([category, grams]) => (
            <div key={category} className="category-item">
              <div className="category-info">
                <div 
                  className="category-color" 
                  style={{ backgroundColor: getCategoryColor(category) }}
                ></div>
                <span className="category-name">{category}</span>
              </div>
              <span className="category-amount">{formatGrams(grams)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklySummary; 