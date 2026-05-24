const express = require('express');
const { signup, login, me, listUsers } = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', protect, me);
router.get('/users', protect, adminOnly, listUsers);

module.exports = router;
