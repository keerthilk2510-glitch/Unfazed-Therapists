const mongoose = require('mongoose');
const packageSchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  name: { type: String, required: true },
  sessionCount: { type: Number, required: true },
  price: { type: Number, required: true },
  expiryDays: { type: Number, default: 90 },
  active: { type: Boolean, default: true },
}, { timestamps: true });
module.exports = mongoose.model('Package', packageSchema);
