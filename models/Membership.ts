import mongoose, { Schema } from 'mongoose';

const MembershipSchema = new Schema(
  {
    name:       { type: String, required: true },          // e.g. "Bronze Plan"
    price:      { type: String, required: true },          // e.g. "FREE" or "$100"
    starLabel:  { type: String, required: true },          // e.g. "BRONZE"
    starColor:  { type: String, required: true },          // hex colour for star & label
    features:   { type: [String], default: [] },
    isActive:   { type: Boolean, default: true },
    sortOrder:  { type: Number, default: 0 },             // controls display order
  },
  { timestamps: true }
);

if (mongoose.models.Membership) delete mongoose.models.Membership;

export default mongoose.models.Membership || mongoose.model('Membership', MembershipSchema);
