const mongoose = require('mongoose');
const clientPackageSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
  sessionsTotal: Number,
  sessionsUsed: { type: Number, default: 0 },
  expiresAt: Date,
}, { timestamps: true });
module.exports = mongoose.model('ClientPackage', clientPackageSchema);
