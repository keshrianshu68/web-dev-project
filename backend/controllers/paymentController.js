const Stripe = require('stripe');

const createCheckoutSession = async (req, res, next) => {
  try {
    const { items = [] } = req.body;
    const origin = process.env.FRONTEND_URL || `${req.protocol}://${req.get('host')}`;

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.json({
        provider: 'mock',
        url: `${origin}/success.html?payment=mock&status=paid`
      });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: items.map((item) => ({
        price_data: {
          currency: 'usd',
          product_data: { name: item.name },
          unit_amount: Math.round(Number(item.price) * 100)
        },
        quantity: item.quantity
      })),
      success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout.html`
    });

    res.json({ provider: 'stripe', url: session.url });
  } catch (error) {
    next(error);
  }
};

module.exports = { createCheckoutSession };
