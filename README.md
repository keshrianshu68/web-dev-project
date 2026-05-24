# AquaFlow E-commerce Website

A full-stack premium water bottle store built with HTML, CSS, vanilla JavaScript, Node.js, Express.js, and MongoDB.

## Features

- Responsive glassmorphism UI with dark mode
- Home, products, product details, cart, auth, admin, checkout, success, contact, FAQ
- Search, filtering, wishlist, ratings, reviews, newsletter UI, chat widget
- LocalStorage cart and wishlist
- JWT authentication with bcrypt password hashing
- MVC-style Express backend with MongoDB models
- Product, cart, order, review, user, and payment APIs
- Stripe checkout session endpoint and mock fallback when keys are not configured

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
copy .env.example .env
```

3. Start MongoDB locally, then seed demo products:

```bash
npm run seed
```

4. Run the server:

```bash
npm run dev
```

5. Open:

```text
http://localhost:5000
```

## Demo Admin

After seeding:

- Email: `admin@aquaflow.com`
- Password: `Admin@12345`

## Project Structure

```text
frontend/
  index.html
  products.html
  product.html
  cart.html
  auth.html
  admin.html
  checkout.html
  success.html
  contact.html
  assets/
    css/styles.css
    js/app.js
backend/
  server.js
  seed.js
  config/db.js
  controllers/
  middleware/
  models/
  routes/
```

## API Overview

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` admin only
- `PUT /api/products/:id` admin only
- `DELETE /api/products/:id` admin only
- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:productId`
- `DELETE /api/cart/:productId`
- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/orders` admin only
- `POST /api/payments/create-checkout-session`
- `POST /api/reviews`

## Payment Notes

Add `STRIPE_SECRET_KEY` to `.env` to create real Stripe Checkout sessions. Without a key, the API returns a mock success URL so the checkout flow remains testable.
