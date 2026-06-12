import mongoose, { Schema } from 'mongoose';

const AppointmentSchema = new Schema(
  {
    // ── who booked ──────────────────────────────────────────
    userId:            { type: Schema.Types.ObjectId, ref: 'User' },
    userName:          { type: String },
    userEmail:         { type: String },
    userPhone:         { type: String },

    // ── who is being booked ─────────────────────────────────
    trainerId:         { type: Schema.Types.ObjectId, ref: 'User' },
    nutritionistId:    { type: String },   // NutritionistProfile _id (plain string)
    nutritionistName:  { type: String },

    // ── appointment details ─────────────────────────────────
    type:              { type: String, required: true },  // 'trainer' | 'nutritionist'
    appointmentDate:   { type: Date, required: true },
    slot:              { type: String },
    consultationType:  { type: String },
    notes:             { type: String },
    status:            { type: String, default: 'pending' },
  },
  { timestamps: true }
);

// Safe model registration — avoids stale schema from hot-reload caching
export default (mongoose.models.Appointment as mongoose.Model<typeof AppointmentSchema>) ||
  mongoose.model('Appointment', AppointmentSchema);
