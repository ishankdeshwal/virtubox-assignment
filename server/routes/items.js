import express from 'express';
import db from '../database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all items for the logged-in user
router.get('/', (req, res) => {
  try {
    const items = db.prepare('SELECT * FROM items WHERE userId = ? ORDER BY createdAt DESC').all(req.user.id);
    res.json(items);
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ error: 'Server error fetching items' });
  }
});

// Create a new item
router.post('/', (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const result = db.prepare('INSERT INTO items (title, description, userId) VALUES (?, ?, ?)').run(
      title.trim(),
      description ? description.trim() : null,
      req.user.id
    );

    const newItem = db.prepare('SELECT * FROM items WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newItem);
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Server error creating item' });
  }
});

// Update an item
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    // Check if item exists and belongs to user
    const item = db.prepare('SELECT * FROM items WHERE id = ? AND userId = ?').get(id, req.user.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    db.prepare('UPDATE items SET title = ?, description = ? WHERE id = ? AND userId = ?').run(
      title.trim(),
      description ? description.trim() : null,
      id,
      req.user.id
    );

    const updatedItem = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
    res.json(updatedItem);
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Server error updating item' });
  }
});

// Delete an item
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Check if item exists and belongs to user
    const item = db.prepare('SELECT * FROM items WHERE id = ? AND userId = ?').get(id, req.user.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    db.prepare('DELETE FROM items WHERE id = ? AND userId = ?').run(id, req.user.id);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Server error deleting item' });
  }
});

export default router;

