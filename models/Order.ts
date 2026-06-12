import mongoose, { Schema } from 'mongoose';

const OrderSchema = new Schema({
  userId:       { type: Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    productId: { type: Schema.Types.ObjectId, ref: 'Product' },
    name:      String,
    quantity:  Number,
    price:     Number,
  }],
  totalAmount:   { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  paymentId:     { type: String },
  orderStatus:   { type: String, enum: ['placed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'placed' },
  address:       { type: Object },
  createdAt:     { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
