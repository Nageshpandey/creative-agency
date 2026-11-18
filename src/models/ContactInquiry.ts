import mongoose, { Schema, Document } from 'mongoose';

export interface IContactInquiry extends Document {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  websiteUrl?: string;
  projectType: string;
  budget: string;
  timeline?: string;
  message: string;
  ip?: string;
  location?: string;
  createdAt: Date;
}

const ContactInquirySchema = new Schema<IContactInquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, trim: true },
    phone: { type: String, trim: true },
    websiteUrl: { type: String, trim: true },
    projectType: { type: String, required: true },
    budget: { type: String, default: 'To be discussed' },
    timeline: { type: String, trim: true },
    message: { type: String, required: true },
    ip: { type: String, trim: true },
    location: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ContactInquiry ||
  mongoose.model<IContactInquiry>('ContactInquiry', ContactInquirySchema);
