const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('ERROR: MONGODB_URI not found in environment.');
    process.exit(1);
  }

  console.log('Connecting to MongoDB...');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log('Connected!');

  const BlogPostSchema = new mongoose.Schema(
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
    { timestamps: true }
  );

  const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);

  const localBlogsPath = path.join(__dirname, '..', 'src', 'data', 'blogs.json');
  if (!fs.existsSync(localBlogsPath)) {
    console.error('blogs.json not found at:', localBlogsPath);
    process.exit(1);
  }

  const rawBlogs = JSON.parse(fs.readFileSync(localBlogsPath, 'utf8'));
  console.log(`Found ${rawBlogs.length} blogs in blogs.json.`);

  let inserted = 0;
  let updated = 0;

  for (const b of rawBlogs) {
    const slug = (b.slug || b.title.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-')).toLowerCase();
    const docData = {
      title: b.title,
      slug,
      excerpt: b.excerpt || '',
      content: b.content || '',
      category: b.category || 'Engineering',
      coverImage: b.coverImage || '',
      readTime: b.readTime || '5 min read',
      author: b.author || 'Code Minerals Team',
      status: b.status || 'Published',
      views: b.views || 0,
      publishedAt: b.publishedAt ? new Date(b.publishedAt) : new Date(),
      metaTitle: b.metaTitle || '',
      metaDescription: b.metaDescription || '',
      keywords: b.keywords || '',
      canonicalUrl: b.canonicalUrl || '',
      ogImage: b.ogImage || '',
    };

    const res = await BlogPost.findOneAndUpdate(
      { slug },
      { $set: docData },
      { upsert: true, new: true, rawResult: true }
    );

    if (res.lastErrorObject?.updatedExisting) {
      updated++;
    } else {
      inserted++;
    }
  }

  console.log(`Seed complete! Inserted: ${inserted}, Updated: ${updated}`);
  const total = await BlogPost.countDocuments();
  console.log(`Total blogs in MongoDB: ${total}`);

  await mongoose.disconnect();
  console.log('Disconnected cleanly.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
