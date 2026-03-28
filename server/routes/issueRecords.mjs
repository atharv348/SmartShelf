import express from 'express';
import IssueRecord from '../models/IssueRecord.mjs';
import Book from '../models/Book.mjs';

const router = express.Router();

// Get all issue records
router.get('/', async (req, res) => {
  try {
    const records = await IssueRecord.find().populate('book').populate('user');
    res.json(records);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Issue a book
router.post('/add', async (req, res) => {
  const { bookId, userId, dueDate } = req.body;
  const newRecord = new IssueRecord({ book: bookId, user: userId, dueDate });

  try {
    await newRecord.save();
    // Update book status to issued
    await Book.findByIdAndUpdate(bookId, { status: 'issued' });
    res.json('Book issued!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Get a record by ID
router.get('/:id', async (req, res) => {
  try {
    const record = await IssueRecord.findById(req.params.id).populate('book').populate('user');
    res.json(record);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Return a book
router.put('/return/:id', async (req, res) => {
  try {
    const record = await IssueRecord.findById(req.params.id);
    record.returnDate = Date.now();
    
    // Calculate fine if overdue
    const today = new Date();
    const dueDate = new Date(record.dueDate);
    if (today > dueDate) {
      const diffTime = Math.abs(today - dueDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      record.fine = diffDays * 10; // Fine: 10 units per day
    }

    await record.save();
    // Update book status to available
    await Book.findByIdAndUpdate(record.book, { status: 'available' });
    res.json('Book returned!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Delete a record
router.delete('/:id', async (req, res) => {
  try {
    await IssueRecord.findByIdAndDelete(req.params.id);
    res.json('Record deleted.');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

export default router;
