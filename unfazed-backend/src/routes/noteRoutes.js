const router = require('express').Router();
const c = require('../controllers/noteController');
const auth = require('../middleware/authMiddleware');
router.post('/', auth, c.create);
router.get('/', auth, c.listTherapist);
router.get('/client/:clientId/shared', c.listSharedForClient);
module.exports = router;
