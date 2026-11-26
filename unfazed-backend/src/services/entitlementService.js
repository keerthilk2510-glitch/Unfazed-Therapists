const Therapist = require('../models/Therapist');
const SubscriptionTierConfig = require('../models/SubscriptionTierConfig');
const Client = require('../models/Client');

// Single source of truth for feature access. Never check tier strings in routes.
async function canAccess(therapistId, featureKey) {
  const therapist = await Therapist.findById(therapistId);
  if (!therapist) return { allowed: false, reason: 'Therapist not found' };
  const tier = await SubscriptionTierConfig.findOne({ tier: therapist.subscriptionTier });
  if (!tier) return { allowed: false, reason: 'Tier config missing' };

  const f = tier.features || {};
  switch (featureKey) {
    case 'analytics.advanced':
      return { allowed: f.analyticsDepth === 'advanced', reason: 'Advanced analytics requires a higher tier' };
    case 'notes.templates':
      return { allowed: (f.noteTemplates || []).length > 1, reason: 'Structured templates require a higher tier' };
    case 'clients.create': {
      const count = await Client.countDocuments({ therapist: therapistId, status: 'active' });
      return { allowed: f.activeClientCap == null || count < f.activeClientCap, reason: `Active client cap reached (${f.activeClientCap})` };
    }
    case 'branding.custom':
      return { allowed: !!f.customBranding, reason: 'Custom branding requires a higher tier' };
    default:
      return { allowed: true };
  }
}
module.exports = { canAccess };
