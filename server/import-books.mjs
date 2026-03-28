import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import fs from 'fs';
import readline from 'readline';
import Book from './models/Book.mjs';

// Use Google's DNS servers to help resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const BATCH_SIZE = 1000;
const CSV_FILE = 'books.csv';

const importCSV = async () => {
  if (!fs.existsSync(CSV_FILE)) {
    console.error(`Error: ${CSV_FILE} not found. Please place your Kaggle dataset as 'books.csv' in the server directory.`);
    console.log('Ensure your CSV has columns in this order: title, author, isbn, category');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for bulk import...');

    const fileStream = fs.createReadStream(CSV_FILE);
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity
    });

    let batch = [];
    let totalImported = 0;
    let isHeader = true;

    for await (const line of rl) {
      if (isHeader) {
        isHeader = false;
        continue;
      }

      // Basic CSV parsing (handles quotes and commas)
      const parts = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
      if (!parts || parts.length < 4) continue;

      const [title, author, isbn, category, description] = parts.map(p => p.replace(/^"|"$/g, '').trim());

      batch.push({
        title,
        author,
        isbn: isbn || `ISBN-${Math.random().toString(36).substr(2, 9)}`,
        category: category || 'General',
        description: description || '',
        status: 'available'
      });

      if (batch.length >= BATCH_SIZE) {
        await Book.insertMany(batch, { ordered: false }).catch(err => {
          // Ignore duplicate key errors if some ISBNs repeat
          if (err.code !== 11000) console.error('Error inserting batch:', err.message);
        });
        totalImported += batch.length;
        console.log(`Imported ${totalImported} books...`);
        batch = [];
      }
    }

    if (batch.length > 0) {
      await Book.insertMany(batch, { ordered: false }).catch(err => {
        if (err.code !== 11000) console.error('Error inserting final batch:', err.message);
      });
      totalImported += batch.length;
    }

    console.log(`Successfully imported ${totalImported} books!`);
    mongoose.connection.close();
  } catch (err) {
    console.error('Import failed:', err);
    process.exit(1);
  }
};

importCSV();
