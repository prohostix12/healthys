import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    age: { type: Number },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    height: { type: Number },
    weight: { type: Number },
    medicalConditions: [String],
    fitnessGoal: { type: String },
    activityLevel: { type: String },
    dietaryPreference: { type: String },
    goals: [String],
    profileImage: { type: String },
    role: {
      type: String,
      enum: ['user', 'nutritionist', 'trainer', 'admin', 'fitness'],
      default: 'user',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
