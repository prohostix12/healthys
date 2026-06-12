import mongoose, { Schema, Document } from "mongoose";

export interface IService extends Document {
  serviceName:    string;
  serviceType:    string;   // Gym | Yoga Centre | Zumba Centre | Fitness Studio | Personal Training
  ownerId:        string;
  ownerName:      string;
  location:       string;   // city / area
  address?:       string;   // street address
  description:    string;
  contactDetails: string;
  phone?:         string;
  email?:         string;
  image?:         string;
  offerings?:     string[];
  workingHours?:  { open: string; close: string };
  status:         "Pending" | "Approved" | "Rejected";
  adminRemarks?:  string;
  createdAt:      Date;
  updatedAt:      Date;
}

const ServiceSchema = new Schema<IService>(
  {
    serviceName:    { type: String, required: true },
    serviceType:    { type: String, required: true },
    ownerId:        { type: String, required: true },
    ownerName:      { type: String, required: true },
    location:       { type: String, required: true },
    address:        { type: String },
    description:    { type: String, required: true },
    contactDetails: { type: String, required: true },
    phone:          { type: String },
    email:          { type: String },
    image:          { type: String },
    offerings:      [{ type: String }],
    workingHours:   { open: { type: String }, close: { type: String } },
    status:         { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    adminRemarks:   { type: String },
  },
  { timestamps: true }
);

export const Service =
  mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
