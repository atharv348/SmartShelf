import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['student', 'librarian', 'admin'], default: 'student' },
  memberId: { type: String, required: true, unique: true },
}, {
  timestamps: true,
});

const User = mongoose.model('User', userSchema);

export default User;
