import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string[];
  client: string;
  year: string;
}

const ProjectSchema = new Schema<IProject>({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  technologies: [{ type: String }],
  challenge: { type: String, required: true },
  solution: { type: String, required: true },
  results: [{ type: String }],
  client: { type: String, default: 'Client Confidential' },
  year: { type: String, default: '2025' },
});

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
