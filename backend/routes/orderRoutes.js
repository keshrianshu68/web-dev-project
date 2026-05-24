const express = require('express');
const { createOrder, myOrders, listOrders } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/my', protect, myOrders);
router.get('/', protect, adminOnly, listOrders);

module.exports = router;
