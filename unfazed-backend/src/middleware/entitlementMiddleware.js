const entitlementService = require('../services/entitlementService');
module.exports = function requireEntitlement(featureKey) {
  return async (req, res, next) => {
    try {
      const result = await entitlementService.canAccess(req.user.id, featureKey);
      if (!result.allowed) return res.status(403).json({ message: 'Upgrade required', featureKey, reason: result.reason });
      req.entitlement = result;
      next();
    } catch (e) { next(e); }
  };
};
