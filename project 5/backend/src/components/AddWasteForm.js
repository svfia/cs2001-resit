import React, { useState } from 'react';
import { wasteAPI } from '../services/api';
import './AddWasteForm.css';

const AddWasteForm = ({ onClose, onWasteAdded }) => {
  const [formData, setFormData] = useState({
    category: '',
    quantityGrams: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = [
    'Bottle',
    'Bag',
    'Wrapper',
    'Container',
    'Straw',
    'Cup',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await wasteAPI.addWasteEntry(formData.category, parseFloat(formData.quantityGrams));
      onWasteAdded();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add waste entry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Waste Entry</h2>
          <button onClick={onClose} className="modal-close">
            ×
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="waste-form">
          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="quantityGrams" className="form-label">
              Quantity (grams)
            </label>
            <input
              type="number"
              id="quantityGrams"
              name="quantityGrams"
              value={formData.quantityGrams}
              onChange={handleChange}
              className="form-input"
              required
              min="0.1"
              step="0.1"
              placeholder="e.g., 15.5"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWasteForm; 