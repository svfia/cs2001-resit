import React, { useState } from 'react';
import { wasteAPI } from '../services/api';
import './AddWasteForm.css';

const AddWasteForm = ({ onEntryAdded }) => {
  const [formData, setFormData] = useState({
    category: '',
    quantityGrams: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const categories = ['Bottle', 'Bag', 'Wrapper', 'Container', 'Straw', 'Cup'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.category || !formData.quantityGrams) {
      setMessage('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      
      await wasteAPI.addEntry({
        category: formData.category,
        quantityGrams: parseFloat(formData.quantityGrams)
      });

      setFormData({ category: '', quantityGrams: '' });
      setMessage('Waste entry added successfully!');
      
      // Notify parent component
      if (onEntryAdded) {
        onEntryAdded();
      }
    } catch (error) {
      console.error('Error adding waste entry:', error);
      setMessage('Failed to add waste entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="add-waste-form">
      <h2>Add New Waste Entry</h2>
      
      {message && (
        <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantityGrams">Quantity (grams):</label>
          <input
            type="number"
            id="quantityGrams"
            name="quantityGrams"
            value={formData.quantityGrams}
            onChange={handleChange}
            placeholder="Enter weight in grams"
            min="0"
            step="0.1"
            required
          />
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Entry'}
        </button>
      </form>
    </div>
  );
};

export default AddWasteForm; 