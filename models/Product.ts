import mongoose, { Schema } from 'mongoose';

const ProductSchema = new Schema(
  {
    name:        { type: String, required: true },
    description: { type: String, default: '' },
    image:       { type: String, default: '' },
    category:    {
      type: String,
      required: true,
      enum: ['Nutrition', 'Supplements', 'Equipment', 'Medical', 'Wearables'],
    },
    price:       { type: Number, required: true, min: 0 },
    stock:       { type: Number, required: true, default: 0, min: 0 },
    badge:       { type: String, default: '' },      // e.g. "Best Seller", "New", "Organic"
    color:       { type: String, default: '#7C3AED' }, // accent colour on card
    rating:      { type: Number, default: 4.5, min: 0, max: 5 },
    reviews:     { type: Number, default: 0, min: 0 },
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

if (mongoose.models.Product) delete mongoose.models.Product;

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
