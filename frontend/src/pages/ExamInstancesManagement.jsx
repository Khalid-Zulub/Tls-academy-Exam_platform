import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { examInstancesAPI } from '../services/api';
import './ExamInstancesManagement.css';

const ExamInstancesManagement = () => {
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingInstance, setEditingInstance] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    class_name: '',
    location: '',
    participants_count: 0,
    pass_mark: 60,
    is_active: true
  });

  useEffect(() => {
    loadInstances();
  }, []);

  const loadInstances = async () => {
    try {
      const response = await examInstancesAPI.getAll();
      if (response.data.success) {
        setInstances(response.data.instances);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading instances:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseInt(value) || 0 : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingInstance) {
        await examInstancesAPI.update(editingInstance.id, formData);
        alert('Exam instance updated successfully!');
      } else {
        await examInstancesAPI.create(formData);
        alert('Exam instance created successfully!');
      }
      setShowForm(false);
      setEditingInstance(null);
      resetForm();
      loadInstances();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving exam instance');
    }
  };

  const handleEdit = (instance) => {
    setEditingInstance(instance);
    setFormData({
      name: instance.name,
      class_name: instance.class_name,
      location: instance.location,
      participants_count: instance.participants_count,
      pass_mark: instance.pass_mark,
      is_active: instance.is_active
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this exam instance?')) {
      return;
    }

    try {
      await examInstancesAPI.delete(id);
      alert('Exam instance deleted successfully!');
      loadInstances();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting exam instance');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      class_name: '',
      location: '',
      participants_count: 0,
      pass_mark: 60,
      is_active: true
    });
  };

  if (loading) {
    return (
      <div className="instances-management-container">
        <div className="loading">Loading exam instances...</div>
      </div>
    );
  }

  return (
    <div className="instances-management-container">
      <div className="management-header">
        <h1>📋 Exam Instances Management</h1>
        <button className="btn-primary" onClick={() => { setShowForm(true); setEditingInstance(null); resetForm(); }}>
          + Create New Instance
        </button>
      </div>

      {showForm && (
        <div className="form-modal">
          <div className="form-content">
            <h2>{editingInstance ? 'Edit' : 'Create'} Exam Instance</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Class Name *</label>
                <input
                  type="text"
                  name="class_name"
                  value={formData.class_name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Participants Count</label>
                  <input
                    type="number"
                    name="participants_count"
                    value={formData.participants_count}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Pass Mark (%)</label>
                  <input
                    type="number"
                    name="pass_mark"
                    value={formData.pass_mark}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                  />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                  />
                  Active
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingInstance ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => { setShowForm(false); setEditingInstance(null); resetForm(); }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="instances-table-container">
        <table className="instances-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Location</th>
              <th>Participants</th>
              <th>Pass Mark</th>
              <th>Status</th>
              <th>Sessions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {instances.length === 0 ? (
              <tr>
                <td colSpan="9" className="no-data">No exam instances found</td>
              </tr>
            ) : (
              instances.map((instance) => (
                <tr key={instance.id}>
                  <td>{instance.id}</td>
                  <td className="name-cell">{instance.name}</td>
                  <td>{instance.class_name}</td>
                  <td>{instance.location}</td>
                  <td className="center">{instance.participants_count}</td>
                  <td className="center">{instance.pass_mark}%</td>
                  <td>
                    <span className={`status-badge ${instance.is_active ? 'active' : 'inactive'}`}>
                      {instance.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="center">
                    <span className="session-info">
                      Active: {instance.active_sessions || 0}<br />
                      Completed: {instance.completed_sessions || 0}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(instance)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(instance.id)}
                      >
                        Delete
                      </button>
                      <Link
                        to={`/dashboard/${instance.id}`}
                        className="btn-view"
                      >
                        Dashboard
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExamInstancesManagement;
