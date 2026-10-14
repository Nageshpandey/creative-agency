import mongoose, { Schema, Document } from 'mongoose';

export interface IVisitorLog extends Document {
  sessionId?: string;
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  path: string;
  referrer: string;
  userAgent: string;
  deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot';
  browser: string;
  os: string;
  duration?: number;
  screenResolution?: string;
  isProxy?: boolean;
  isHosting?: boolean;
  asn?: string;
  postalCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  exactAddress?: string;
  locSource?: 'gps' | 'ip';
  accuracy?: number;
  createdAt: Date;
  updatedAt?: Date;
}

const VisitorLogSchema = new Schema<IVisitorLog>(
  {
    sessionId: { type: String, index: true },
    ip: { type: String, required: true, index: true },
    country: { type: String, default: 'Unknown', index: true },
    countryCode: { type: String, default: 'UN' },
    city: { type: String, default: 'Unknown' },
    region: { type: String, default: 'Unknown' },
    isp: { type: String, default: 'Unknown' },
    path: { type: String, default: '/', index: true },
    referrer: { type: String, default: 'Direct' },
    userAgent: { type: String, default: '' },
    deviceType: { type: String, enum: ['Mobile', 'Desktop', 'Tablet', 'Bot'], default: 'Desktop' },
    browser: { type: String, default: 'Unknown' },
    os: { type: String, default: 'Unknown' },
    duration: { type: Number, default: 0 },
    screenResolution: { type: String },
    isProxy: { type: Boolean, default: false },
    isHosting: { type: Boolean, default: false },
    asn: { type: String },
    postalCode: { type: String },
    timezone: { type: String },
    lat: { type: Number },
    lon: { type: Number },
    exactAddress: { type: String },
    locSource: { type: String, enum: ['gps', 'ip'], default: 'ip' },
    accuracy: { type: Number },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.VisitorLog ||
  mongoose.model<IVisitorLog>('VisitorLog', VisitorLogSchema);
