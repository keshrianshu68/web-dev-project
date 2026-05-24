const Product = require('../models/Product');
const Review = require('../models/Review');

const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name')
      .sort('-createdAt');
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const review = await Review.create({
      user: req.user._id,
      product: req.body.productId,
      rating: req.body.rating,
      comment: req.body.comment
    });

    const stats = await Review.aggregate([
      { $match: { product: review.product } },
      { $group: { _id: '$product', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    if (stats[0]) {
      await Product.findByIdAndUpdate(review.product, {
        rating: Number(stats[0].avg.toFixed(1)),
        reviewCount: stats[0].count
      });
    }

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

module.exports = { getProductReviews, createReview };
