const mongoose = require('mongoose');
const clientSchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  status: { type: String, enum: ['lead','active','inactive','archived'], default: 'lead' },
  tags: [String],
  intake: {
    age: Number, gender: String, presentingConcern: String, history: String,
    consentAcceptedAt: Date, consentText: String,
  },
}, { timestamps: true });
clientSchema.index({ therapist: 1, email: 1 }, { unique: true });
module.exports = mongoose.model('Client', clientSchema);
