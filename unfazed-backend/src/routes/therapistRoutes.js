const router = require('express').Router();
const c = require('../controllers/therapistController');
const auth = require('../middleware/authMiddleware');
router.get('/slug/:slug', c.getPublicProfile);
router.put('/me', auth, c.updateProfile);
module.exports = router;
