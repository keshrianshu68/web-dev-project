const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    price: { type: Number, required: true, min: 0 },
    capacity: { type: String, required: true },
    material: { type: String, required: true },
    temperatureRetention: { type: String, required: true },
    durabilityRating: { type: Number, min: 1, max: 5, default: 5 },
    leakProof: { type: Boolean, default: true },
    ecoFriendly: { type: Boolean, default: true },
    stock: { type: Number, default: 25 },
    images: [{ type: String, required: true }],
    category: { type: String, default: 'Premium Bottle' },
    description: { type: String, required: true },
    features: [String],
    durability: String,
    rustResistance: String,
    bpaFree: { type: Boolean, default: true },
    heatRetention: String,
    coldRetention: String,
    warranty: String,
    usageRecommendations: [String],
    cleaningInstructions: [String],
    rating: { type: Number, min: 0, max: 5, default: 4.8 },
    reviewCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
