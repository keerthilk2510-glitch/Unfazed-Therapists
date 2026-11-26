const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  type: { type: String, enum: ['private','shared'], required: true },
  template: { type: String, enum: ['freeform','soap','dap'], default: 'freeform' },
  content: { type: String, default: '' },
}, { timestamps: true });
module.exports = mongoose.model('SessionNote', noteSchema);
