import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import booksRouter from './routes/books.mjs';
import usersRouter from './routes/users.mjs';
import issueRecordsRouter from './routes/issueRecords.mjs';

// Use Google's DNS servers to help resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI;
console.log('Connecting to MongoDB...');
mongoose.connect(uri)
  .then(() => console.log('MongoDB database connection established successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

const connection = mongoose.connection;
// No need for connection.once('open') if using .then() above, but keeping for compatibility
connection.once('open', () => {
  // Already logged in .then()
});

app.use('/books', booksRouter);
app.use('/users', usersRouter);
app.use('/issueRecords', issueRecordsRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
