const mongoose = require('mongoose');
const therapistSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  bio: String,
  specializations: [String],
  languages: [String],
  sessionDuration: { type: Number, default: 45 },
  pricePerSession: { type: Number, default: 299 },
  subscriptionTier: { type: String, default: 'starter' },
}, { timestamps: true });
module.exports = mongoose.model('Therapist', therapistSchema);
