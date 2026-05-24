const Order = require('../models/Order');

const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentProvider = 'mock' } = req.body;
    const totalAmount = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      paymentProvider,
      totalAmount,
      paymentStatus: paymentProvider === 'cod' ? 'pending' : 'paid',
      orderStatus: 'confirmed'
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const myOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, myOrders, listOrders };
