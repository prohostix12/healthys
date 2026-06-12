import mongoose, { Schema } from 'mongoose';

const WorkoutSchema = new Schema({
  trainerId:      { type: Schema.Types.ObjectId, ref: 'User' },
  userId:         { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title:          { type: String, required: true },
  exercises: [{
    name:     { type: String },
    sets:     { type: Number },
    reps:     { type: Number },
    weight:   { type: Number },
    duration: { type: Number },
  }],
  duration:       { type: Number },
  caloriesBurned: { type: Number },
  difficulty:     { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  completedAt:    { type: Date },
  createdAt:      { type: Date, default: Date.now },
});

export default mongoose.models.Workout || mongoose.model('Workout', WorkoutSchema);
