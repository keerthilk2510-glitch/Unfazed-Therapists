const mongoose = require('mongoose');
const tierSchema = new mongoose.Schema({
  tier: { type: String, required: true, unique: true },
  priceMonthly: { type: Number, required: true },
  features: {
    activeClientCap: Number,
    noteTemplates: [String],
    analyticsDepth: String,
    customBranding: Boolean,
    maxPackages: Number,
  },
}, { timestamps: true });
module.exports = mongoose.model('SubscriptionTierConfig', tierSchema);
