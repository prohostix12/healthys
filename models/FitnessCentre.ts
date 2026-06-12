import mongoose, { Schema } from 'mongoose';

const FitnessCentreSchema = new Schema({
  centreType:        { type: String, required: true, enum: ['Gym', 'Yoga Centre', 'Zumba Centre', 'Fitness Studio', 'Personal Training Centre', 'CrossFit Centre', 'Aerobics Centre'] },
  centreName:        { type: String, required: true },
  description:       { type: String, required: true },
  location:          { type: String, required: true },
  address:           { type: String, required: true },
  phone:             { type: String, required: true },
  email:             { type: String, required: true },
  trainers:          [{ name: String, specialty: String }],
  programs:          [String],
  workingHours:      { open: String, close: String },
  membershipPlans:   [{ name: String, duration: String, price: Number }],
  facilities:        [String],
  image:             { type: String },
  status:            { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Active', 'Inactive'], default: 'Pending' },
  adminId:           { type: String, required: true },
  hiddenFromAdmin:   { type: Boolean, default: false },
  createdAt:         { type: Date, default: Date.now },
  updatedAt:         { type: Date, default: Date.now },
});

if (mongoose.models.FitnessCentre) {
  delete mongoose.models.FitnessCentre;
}

export default mongoose.models.FitnessCentre || mongoose.model('FitnessCentre', FitnessCentreSchema);
