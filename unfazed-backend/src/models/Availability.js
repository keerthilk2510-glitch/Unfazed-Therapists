const mongoose = require('mongoose');
const availabilitySchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  weekly: [{ dayOfWeek: Number, start: String, end: String }],
  overrides: [{ date: String, start: String, end: String, type: { type: String, enum: ['open','blocked'] } }],
  bufferMinutes: { type: Number, default: 10 },
  timezone: { type: String, default: 'Asia/Kolkata' },
}, { timestamps: true });
module.exports = mongoose.model('Availability', availabilitySchema);
