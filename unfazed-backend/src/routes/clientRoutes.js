const router = require('express').Router();
const c = require('../controllers/clientController');
const auth = require('../middleware/authMiddleware');
const requireEntitlement = require('../middleware/entitlementMiddleware');
router.get('/', auth, c.list);
router.post('/', auth, requireEntitlement('clients.create'), c.create);
router.get('/:id', auth, c.get);
router.put('/:id/intake', auth, c.submitIntake);
module.exports = router;
