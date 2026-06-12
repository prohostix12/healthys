import mongoose, { Schema } from 'mongoose';

const TrainerSchema = new Schema({
  name:        { type: String, required: true },
  specialty:   { type: String, required: true },
  exp:         { type: String, required: true },
  rating:      { type: Number, default: 4.8 },
  clients:     { type: Number, default: 0 },
  color:       { type: String, default: '#7C3AED' },
  tags:        { type: [String], default: [] },
  image:       { type: String },
  ownerId:     { type: String, required: true },
  createdAt:   { type: Date, default: Date.now },
});

export default mongoose.models.Trainer || mongoose.model('Trainer', TrainerSchema);
