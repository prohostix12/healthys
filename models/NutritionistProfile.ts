import mongoose, { Schema } from 'mongoose';

const NutritionistProfileSchema = new Schema({
  // Identity
  name:             { type: String, required: true },
  email:            { type: String, required: true },
  phone:            { type: String, required: true },
  profilePhoto:     { type: String },

  // Professional
  qualification:    { type: String, required: true },
  experience:       { type: String, required: true },
  specialization:   { type: String, required: true },
  nutritionCategory:{
    type: String,
    required: true,
    enum: [
      'Pregnancy Nutritionist',
      'Pre and Post Pregnancy Nutritionist',
      'Pediatric Nutritionist',
      'Vegan Nutritionist',
      'Bodybuilding Nutritionist',
      'Weight Gain and Weight Loss Nutritionist',
      'Healthy Lifestyle Nutritionist',
    ],
  },
  bio:              { type: String, required: true },
  certifications:   [String],

  // Contact & Schedule
  location:         { type: String },
  availability:     { type: String },       // e.g. "Mon–Fri, 9am–6pm"
  consultationFee:  { type: Number },
  languages:        [String],
  consultationMode: { type: String },       // Online / In-Person / Both

  // Workflow
  status:           { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  adminRemarks:     { type: String },
  userId:           { type: String, required: true },  // submitter's user id
  hiddenFromAdmin:  { type: Boolean, default: false },
}, { timestamps: true });

if (mongoose.models.NutritionistProfile) {
  delete mongoose.models.NutritionistProfile;
}

export default mongoose.models.NutritionistProfile ||
  mongoose.model('NutritionistProfile', NutritionistProfileSchema);
