import mongoose, { Schema, Document } from 'mongoose';

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string;
  readTime: string;
  author: string;
  status: 'Draft' | 'Published';
  views: number;
  publishedAt: Date;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, required: true, default: 'Engineering' },
    coverImage: { type: String, default: '' },
    readTime: { type: String, default: '5 min read' },
    author: { type: String, default: 'Code Minerals Team' },
    status: { type: String, default: 'Published' },
    views: { type: Number, default: 0 },
    publishedAt: { type: Date, default: Date.now },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    keywords: { type: String, default: '' },
    canonicalUrl: { type: String, default: '' },
    ogImage: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.BlogPost || mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);
