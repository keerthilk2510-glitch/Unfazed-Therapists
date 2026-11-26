const mongoose = require('mongoose');
const paymentSchema = new mongoose.Schema({
  therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'Therapist', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session' },
  gatewayTransactionId: String,
  amount: { type: Number, required: true },
  platformFee: { type: Number, default: 0 },
  netAmount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  status: { type: String, enum: ['created','paid','failed','refunded'], default: 'created' },
  invoicePath: String,
}, { timestamps: true });
module.exports = mongoose.model('Payment', paymentSchema);
