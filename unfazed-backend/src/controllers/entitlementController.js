const { canAccess } = require('../services/entitlementService');
exports.check = async (req, res, next) => {
  try {
    res.json(await canAccess(req.user.id, req.params.featureKey));
  } catch (e) { next(e); }
};
