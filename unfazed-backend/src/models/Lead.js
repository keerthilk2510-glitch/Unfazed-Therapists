const mongoose = require('mongoose');
const leadSchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist' },
  name: String, email: String, phone: String, source: String, status: { type: String, default: 'new' },
}, { timestamps: true });
module.exports = mongoose.model('Lead', leadSchema);
