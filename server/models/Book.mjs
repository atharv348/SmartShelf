import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const bookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: { type: String, default: '' },
  status: { type: String, enum: ['available', 'issued'], default: 'available' },
}, {
  timestamps: true,
});

bookSchema.index({ title: 'text', author: 'text', isbn: 'text', description: 'text' });

const Book = mongoose.model('Book', bookSchema);

export default Book;
