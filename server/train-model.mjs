import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import natural from 'natural';
import Book from './models/Book.mjs';
import fs from 'fs';

// Use Google's DNS servers to help resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const TfIdf = natural.TfIdf;
const tfidf = new TfIdf();

const trainModel = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for training...');

    const books = await Book.find({ description: { $ne: '' } });
    console.log(`Training model with ${books.length} book descriptions...`);

    if (books.length === 0) {
      console.log('No descriptions found to train on. Please import some data first.');
      process.exit(0);
    }

    // Add each description as a document in TF-IDF
    books.forEach((book, index) => {
      tfidf.addDocument(book.description, book._id.toString());
    });

    // Save the model (serialized)
    const modelData = JSON.stringify(tfidf);
    fs.writeFileSync('book-model.json', modelData);
    console.log('Model trained and saved to book-model.json');

    mongoose.connection.close();
  } catch (err) {
    console.error('Training failed:', err);
    process.exit(1);
  }
};

trainModel();
