import { useState, useEffect } from 'react';
import { itemsAPI } from '../utils/api';
import ItemModal from '../components/ItemModal';

function Dashboard({ setIsAuthenticated }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await itemsAPI.getAll();
      setItems(data);
    } catch (err) {
      setError(err.message);
      if (err.message.includes('token') || err.message.includes('401') || err.message.includes('403')) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await itemsAPI.delete(id);
      setSuccess('Item deleted successfully');
      fetchItems();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleModalSuccess = () => {
    setSuccess(editingItem ? 'Item updated successfully' : 'Item created successfully');
    fetchItems();
    handleModalClose();
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          {user && <span>Welcome, {user.name}</span>}
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="items-container">
        <div className="items-header">
          <h2>My Items</h2>
          <button className="btn btn-primary" onClick={handleCreate}>
            Create New Item
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading items...</div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <p>No items yet</p>
            <p>Click "Create New Item" to get started</p>
          </div>
        ) : (
          <div className="items-list">
            {items.map((item) => (
              <div key={item.id} className="item-card">
                <div className="item-header">
                  <div style={{ flex: 1 }}>
                    <div className="item-title">{item.title}</div>
                    {item.description && <div className="item-description">{item.description}</div>}
                    <div className="item-date">
                      Created: {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="item-actions">
                    <button className="btn-small btn-edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button className="btn-small btn-delete" onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <ItemModal
          item={editingItem}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          onError={(err) => {
            setError(err);
            setTimeout(() => setError(''), 3000);
          }}
        />
      )}
    </div>
  );
}

export default Dashboard;

