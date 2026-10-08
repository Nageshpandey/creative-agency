import mongoose, { Schema, Document } from 'mongoose';

export interface IVisitorLog extends Document {
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  path: string;
  referrer: string;
  userAgent: string;
  deviceType: 'Mobile' | 'Desktop' | 'Tablet';
  browser: string;
  os: string;
  createdAt: Date;
}

const VisitorLogSchema = new Schema<IVisitorLog>(
  {
    ip: { type: String, required: true, index: true },
    country: { type: String, default: 'Unknown', index: true },
    countryCode: { type: String, default: 'UN' },
    city: { type: String, default: 'Unknown' },
    region: { type: String, default: 'Unknown' },
    isp: { type: String, default: 'Unknown' },
    path: { type: String, default: '/', index: true },
    referrer: { type: String, default: 'Direct' },
    userAgent: { type: String, default: '' },
    deviceType: { type: String, enum: ['Mobile', 'Desktop', 'Tablet'], default: 'Desktop' },
    browser: { type: String, default: 'Unknown' },
    os: { type: String, default: 'Unknown' },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.VisitorLog ||
  mongoose.model<IVisitorLog>('VisitorLog', VisitorLogSchema);
