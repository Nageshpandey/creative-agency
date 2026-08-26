import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  fullDescription: string;
  capabilities: string[];
  ctaText: string;
}

const ServiceSchema = new Schema<IService>({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  fullDescription: { type: String, required: true },
  capabilities: [{ type: String }],
  ctaText: { type: String, default: 'EXPLORE SERVICE →' },
});

export default mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
