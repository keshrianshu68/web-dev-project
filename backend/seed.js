require('dotenv').config();

const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const img = (query) =>
  `https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80&${query}`;

const products = [
  {
    name: 'Stainless Steel Bottle',
    slug: 'stainless-steel-bottle',
    price: 39,
    capacity: '750ml',
    material: '18/8 Stainless Steel',
    temperatureRetention: '24h cold / 12h hot',
    images: [img('steel'), img('insulated')],
    description: 'A vacuum insulated everyday bottle with a polished premium finish.',
    features: ['Double-wall insulation', 'Sweat-free exterior', 'Wide mouth design'],
    durability: 'Impact tested stainless body with reinforced base.',
    rustResistance: 'Food-grade 18/8 steel resists oxidation and metallic taste.',
    heatRetention: 'Keeps coffee and tea warm for up to 12 hours.',
    coldRetention: 'Maintains chilled drinks for up to 24 hours.',
    warranty: 'Lifetime limited warranty.',
    usageRecommendations: ['Office', 'Travel', 'Daily commute'],
    cleaningInstructions: ['Hand wash cap', 'Use mild soap', 'Air dry open']
  },
  {
    name: 'Smart Temperature Bottle',
    slug: 'smart-temperature-bottle',
    price: 69,
    capacity: '500ml',
    material: 'Smart Steel + LED Sensor',
    temperatureRetention: '20h cold / 10h hot',
    images: [img('smart'), img('display')],
    description: 'A sleek smart bottle with touch temperature display built into the lid.',
    features: ['LED temperature cap', 'Recharge-free sensor', 'Tea infuser included'],
    durability: 'Water-resistant lid and scratch-resistant powder coating.',
    rustResistance: 'Medical-grade liner resists corrosion.',
    heatRetention: 'Keeps drinks hot for up to 10 hours.',
    coldRetention: 'Keeps drinks cold for up to 20 hours.',
    warranty: '2 year smart-lid warranty.',
    usageRecommendations: ['Tea', 'Coffee', 'Long work days'],
    cleaningInstructions: ['Do not soak smart cap', 'Wipe display lid', 'Bottle hand wash only']
  },
  {
    name: 'Copper Bottle',
    slug: 'copper-bottle',
    price: 49,
    capacity: '1L',
    material: 'Pure Copper',
    temperatureRetention: 'Naturally cool',
    images: [img('copper'), img('wellness')],
    description: 'A wellness-focused copper bottle with a hammered artisan finish.',
    features: ['Pure copper body', 'Ayurvedic-inspired design', 'Natural patina finish'],
    durability: 'Thick copper wall with leak-resistant threaded cap.',
    rustResistance: 'Copper does not rust and develops a natural patina over time.',
    heatRetention: 'Best used for room-temperature water.',
    coldRetention: 'Naturally keeps water pleasantly cool.',
    warranty: '1 year material warranty.',
    usageRecommendations: ['Morning hydration', 'Yoga', 'Home wellness'],
    cleaningInstructions: ['Use lemon and salt monthly', 'Avoid dishwasher', 'Dry immediately']
  },
  {
    name: 'Sports Bottle',
    slug: 'sports-bottle',
    price: 34,
    capacity: '1L',
    material: 'Tritan BPA-Free Polymer',
    temperatureRetention: '12h cold',
    images: [img('sports'), img('gym')],
    description: 'A rugged high-flow bottle built for workouts, hiking, and training.',
    features: ['One-hand flip lid', 'Carry loop', 'Measurement markers'],
    durability: 'Drop-tested polymer shell with grip texture.',
    rustResistance: 'Rust-free polymer construction.',
    heatRetention: 'Designed for cold and room-temperature drinks.',
    coldRetention: 'Keeps water cold for up to 12 hours with ice.',
    warranty: '18 month active-use warranty.',
    usageRecommendations: ['Gym', 'Cycling', 'Hiking'],
    cleaningInstructions: ['Top-rack dishwasher safe', 'Remove silicone seal weekly', 'Dry before storing']
  },
  {
    name: 'Kids Water Bottle',
    slug: 'kids-water-bottle',
    price: 29,
    capacity: '500ml',
    material: 'BPA-Free Stainless Steel',
    temperatureRetention: '18h cold / 8h hot',
    images: [img('kids'), img('school')],
    description: 'A compact leak-proof bottle with soft-touch grip for school days.',
    features: ['Soft straw lid', 'Name label base', 'Easy-grip shape'],
    durability: 'Dent-resistant shell with protective boot.',
    rustResistance: 'Food-safe steel interior keeps flavors fresh.',
    heatRetention: 'Warm drinks stay cozy for up to 8 hours.',
    coldRetention: 'Cold drinks stay chilled for up to 18 hours.',
    warranty: '1 year kid-proof warranty.',
    usageRecommendations: ['School', 'Picnics', 'Sports practice'],
    cleaningInstructions: ['Wash straw daily', 'Use bottle brush', 'Do not microwave']
  }
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);

  const adminExists = await User.findOne({ email: 'admin@aquaflow.com' });
  if (!adminExists) {
    await User.create({
      name: 'AquaFlow Admin',
      email: 'admin@aquaflow.com',
      password: 'Admin@12345',
      role: 'admin'
    });
  }

  console.log('Seed data created');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
