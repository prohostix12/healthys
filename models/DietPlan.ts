import mongoose, { Schema } from 'mongoose';

const DietPlanSchema = new Schema({
  userId:         { type: Schema.Types.ObjectId, ref: 'User', required: true },
  nutritionistId: { type: Schema.Types.ObjectId, ref: 'User' },
  title:          { type: String, default: 'My Diet Plan' },
  breakfast:      [{ food: String, calories: Number, protein: Number, carbs: Number, fat: Number }],
  lunch:          [{ food: String, calories: Number, protein: Number, carbs: Number, fat: Number }],
  dinner:         [{ food: String, calories: Number, protein: Number, carbs: Number, fat: Number }],
  snacks:         [{ food: String, calories: Number, protein: Number }],
  totalCalories:  { type: Number, default: 0 },
  weekPlan:       { type: Object, default: {} },
  notes:          { type: String },
  isActive:       { type: Boolean, default: true },
  createdAt:      { type: Date, default: Date.now },
});

export default mongoose.models.DietPlan || mongoose.model('DietPlan', DietPlanSchema);
