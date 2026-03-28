import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const issueRecordSchema = new Schema({
  book: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  issueDate: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  fine: { type: Number, default: 0 },
}, {
  timestamps: true,
});

const IssueRecord = mongoose.model('IssueRecord', issueRecordSchema);

export default IssueRecord;
