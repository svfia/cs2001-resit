import React, { useState, useEffect } from 'react';
import { wasteAPI } from '../services/api';
import './EntryManager.css';

const EntryManager = ({ onEntryUpdated }) => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editForm, setEditForm] = useState({
    category: '',
    quantityGrams: ''
  });

  const categories = ['Bottle', 'Bag', 'Wrapper', 'Container', 'Straw', 'Cup'];

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const response = await wasteAPI.getAllEntries();
      
      // Ensure we always have an array, even if the API returns something unexpected
      const entriesData = Array.isArray(response.data) ? response.data : [];
      setEntries(entriesData);
    } catch (error) {
      console.error('Error loading entries:', error);
      setEntries([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setEditForm({
      category: entry.category,
      quantityGrams: entry.quantityGrams.toString()
    });
  };

  const handleCancelEdit = () => {
    setEditingEntry(null);
    setEditForm({ category: '', quantityGrams: '' });
  };

  const handleUpdate = async () => {
    try {
      await wasteAPI.updateEntry(editingEntry.id, {
        category: editForm.category,
        quantityGrams: parseFloat(editForm.quantityGrams)
      });
      
      // Update the entry in the local state
      setEntries(entries.map(entry => 
        entry.id === editingEntry.id 
          ? { ...entry, category: editForm.category, quantityGrams: parseFloat(editForm.quantityGrams) }
          : entry
      ));
      
      setEditingEntry(null);
      setEditForm({ category: '', quantityGrams: '' });
      
      // Notify parent component to refresh summary
      if (onEntryUpdated) {
        onEntryUpdated();
      }
    } catch (error) {
      console.error('Error updating entry:', error);
      alert('Failed to update entry. Please try again.');
    }
  };

  const handleDelete = async (entryId) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) {
      return;
    }

    try {
      await wasteAPI.deleteEntry(entryId);
      setEntries(entries.filter(entry => entry.id !== entryId));
      
      // Notify parent component to refresh summary
      if (onEntryUpdated) {
        onEntryUpdated();
      }
    } catch (error) {
      console.error('Error deleting entry:', error);
      alert('Failed to delete entry. Please try again.');
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  if (loading) {
    return <div className="entry-manager-loading">Loading entries...</div>;
  }

  return (
    <div className="entry-manager">
      <h3>Manage Your Entries</h3>
      
      {!entries || entries.length === 0 ? (
        <div className="no-entries">
          <p>No entries found. Start tracking your plastic waste!</p>
        </div>
      ) : (
        <div className="entries-list">
          {entries.map(entry => (
            <div key={entry.id} className="entry-item">
              {editingEntry?.id === entry.id ? (
                <div className="edit-form">
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                    className="edit-select"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  
                  <input
                    type="number"
                    value={editForm.quantityGrams}
                    onChange={(e) => setEditForm({...editForm, quantityGrams: e.target.value})}
                    placeholder="Quantity (grams)"
                    className="edit-input"
                    min="0"
                    step="0.1"
                  />
                  
                  <div className="edit-actions">
                    <button onClick={handleUpdate} className="save-btn">Save</button>
                    <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="entry-content">
                  <div className="entry-info">
                    <span className="entry-category">{entry.category}</span>
                    <span className="entry-quantity">{entry.quantityGrams}g</span>
                    <span className="entry-date">{formatDate(entry.timestamp)}</span>
                  </div>
                  
                  <div className="entry-actions">
                    <button 
                      onClick={() => handleEdit(entry)} 
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(entry.id)} 
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EntryManager; 