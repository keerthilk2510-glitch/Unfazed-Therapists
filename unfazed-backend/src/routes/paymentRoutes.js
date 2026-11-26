const router = require('express').Router();
const c = require('../controllers/paymentController');
const auth = require('../middleware/authMiddleware');
router.post('/order', auth, c.createOrder);
router.post('/verify', auth, c.verify);
router.post('/webhook', c.webhook);
router.get('/packages', auth, c.listPackages);
router.post('/packages', auth, c.createPackage);
module.exports = router;
