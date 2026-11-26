const mongoose = require('mongoose');
const sessionSchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  startsAt: { type: Date, required: true },
  durationMinutes: { type: Number, required: true },
  status: { type: String, enum: ['booked','completed','cancelled','no_show'], default: 'booked' },
  payment: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'ClientPackage' },
}, { timestamps: true });
sessionSchema.index({ therapist: 1, startsAt: 1 }, { unique: true });
module.exports = mongoose.model('Session', sessionSchema);
