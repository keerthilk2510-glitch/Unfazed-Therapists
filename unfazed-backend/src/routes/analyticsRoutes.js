const router = require('express').Router();
const c = require('../controllers/analyticsController');
const auth = require('../middleware/authMiddleware');
const requireEntitlement = require('../middleware/entitlementMiddleware');
router.get('/overview', auth, requireEntitlement('analytics.advanced'), c.overview);
module.exports = router;
