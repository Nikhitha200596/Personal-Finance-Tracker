const mongoose = require('mongoose');
const TransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['expense', 'income'], required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  category: { type: String, default: 'Other' },
  tags: { type: [String], default: [] },
  date: { type: Date, default: Date.now },
  note: { type: String },
});
module.exports = mongoose.model('Transaction', TransactionSchema);