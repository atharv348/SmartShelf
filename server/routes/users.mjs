import express from 'express';
import User from '../models/User.mjs';

const router = express.Router();

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Add a new user
router.post('/add', async (req, res) => {
  const { name, email, role, memberId } = req.body;
  const newUser = new User({ name, email, role, memberId });

  try {
    await newUser.save();
    res.json('User added!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Get a user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Update a user
router.put('/update/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user.name = req.body.name;
    user.email = req.body.email;
    user.role = req.body.role;
    user.memberId = req.body.memberId;

    await user.save();
    res.json('User updated!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// Delete a user
router.delete('/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json('User deleted.');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

export default router;
