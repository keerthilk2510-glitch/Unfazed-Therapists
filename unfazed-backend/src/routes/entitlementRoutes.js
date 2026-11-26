const router = require('express').Router();
const c = require('../controllers/entitlementController');
const auth = require('../middleware/authMiddleware');
router.get('/can-access/:featureKey', auth, c.check);
module.exports = router;
