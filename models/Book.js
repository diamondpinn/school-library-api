const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  isbn: { type: String, required: true, unique: true }, // Unique prevents duplicates
  authors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Author' }], // Links to Author model
  status: { type: String, enum: ['IN', 'OUT'], default: 'IN' },
  borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Attendant', default: null },
  returnDate: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);