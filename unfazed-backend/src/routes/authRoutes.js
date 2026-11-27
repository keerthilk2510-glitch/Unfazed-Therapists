const router = require('express').Router();
const ... = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const authController = require("../controllers/authController");
const { body } = require('express-validator');
router.post('/register', body('email').isEmail(), body('password').isLength({ min: 8 }), c.register);
router.post('/login', c.login);
router.post("/login", authController.login);

module.exports = router;