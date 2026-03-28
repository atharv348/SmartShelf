import express from 'express';
import natural from 'natural';
import fs from 'fs';
import Book from '../models/Book.mjs';

const router = express.Router();
const TfIdf = natural.TfIdf;
let tfidf = null;

// Load the trained model if available
const loadModel = () => {
  if (fs.existsSync('book-model.json')) {
    const modelData = fs.readFileSync('book-model.json', 'utf8');
    tfidf = new TfIdf(JSON.parse(modelData));
    console.log('Semantic model loaded.');
  } else {
    console.warn('Semantic model not found. Semantic search will be disabled.');
  }
};

loadModel();

// Semantic search using the trained model
router.get('/semantic-search', async (req, res) => {
  const { query } = req.query;
  if (!tfidf) {
    return res.status(503).json('Model not trained yet.');
  }

  try {
    const results = [];
    tfidf.tfidfs(query, (i, score, bookId) => {
      if (score > 0) {
        results.push({ bookId, score });
      }
    });

    // Sort by score and take top matches
    const sorted = results.sort((a, b) => b.score - a.score).slice(0, 10);
    const bookIds = sorted.map(r => r.bookId);

    const books = await Book.find({ _id: { $in: bookIds } });
    
    // Sort the results back to the order of semantic scores
    const orderedBooks = bookIds.map(id => books.find(b => b._id.toString() === id)).filter(Boolean);

    res.json(orderedBooks);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Get all books
router.get('/', async (req, res) => {
  const { search, page = 1, limit = 50 } = req.query;
  const skip = (page - 1) * limit;

  try {
    let query = {};
    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { author: { $regex: search, $options: 'i' } },
          { isbn: { $regex: search, $options: 'i' } }
        ]
      };
    }
    
    const books = await Book.find(query)
      .sort({ createdAt: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));
      
    const total = await Book.countDocuments(query);
    
    res.json({
      books,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Add a new book
router.post('/add', async (req, res) => {
  const { title, author, isbn, category } = req.body;
  const newBook = new Book({ title, author, isbn, category });

  try {
    await newBook.save();
    res.json('Book added!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Get a book by ID
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    res.json(book);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Update a book
router.put('/update/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    book.title = req.body.title;
    book.author = req.body.author;
    book.isbn = req.body.isbn;
    book.category = req.body.category;
    book.status = req.body.status;

    await book.save();
    res.json('Book updated!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Delete a book
router.delete('/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json('Book deleted.');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

export default router;
