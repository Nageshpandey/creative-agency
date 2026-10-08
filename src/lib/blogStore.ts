import { connectToDatabase } from '@/lib/db';
import BlogPost from '@/models/BlogPost';

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string;
  readTime: string;
  author: string;
  status: 'Draft' | 'Published';
  views?: number;
  publishedAt: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  createdAt: string;
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function autoInjectAltTags(content: string, title: string, category?: string): string {
  if (!content) return content;
  const cleanTitle = title.replace(/"/g, '&quot;').trim();
  const cleanCategory = (category || 'Engineering').replace(/"/g, '&quot;').trim();

  // 1. Replace <img> tags missing alt attribute
  let processed = content.replace(
    /<img\s+(?![^>]*\balt=)([^>]*)\/?>/gi,
    `<img alt="Visual representation for ${cleanTitle} - ${cleanCategory}" $1 />`
  );

  // 2. Replace empty alt="" or alt='' with title-based descriptive alt
  processed = processed.replace(
    /<img([^>]*)\balt=["']\s*["']([^>]*)\/?>/gi,
    `<img$1 alt="Technical illustration for ${cleanTitle} - ${cleanCategory}"$2 />`
  );

  return processed;
}

export async function addBlogToStore(data: {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string;
  readTime?: string;
  author?: string;
  status?: 'Draft' | 'Published';
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}): Promise<BlogItem> {
  const finalSlug = data.slug && data.slug.trim() ? generateSlug(data.slug) : generateSlug(data.title);
  const now = new Date().toISOString();
  const processedContent = autoInjectAltTags(data.content, data.title, data.category);

  const db = await connectToDatabase();
  if (!db) {
    throw new Error('Database connection failed');
  }

  const doc = await BlogPost.create({
    title: data.title.trim(),
    slug: finalSlug,
    excerpt: data.excerpt.trim(),
    content: processedContent,
    category: data.category || 'Engineering',
    coverImage: data.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    readTime: data.readTime || '5 min read',
    author: data.author || 'Code Minerals Team',
    status: data.status || 'Published',
    views: 0,
    publishedAt: now,
    metaTitle: data.metaTitle ? data.metaTitle.trim() : '',
    metaDescription: data.metaDescription ? data.metaDescription.trim() : '',
    keywords: data.keywords ? data.keywords.trim() : '',
    canonicalUrl: data.canonicalUrl ? data.canonicalUrl.trim() : '',
    ogImage: data.ogImage ? data.ogImage.trim() : '',
    createdAt: now,
  });

  return {
    id: String(doc._id),
    title: String(doc.title),
    slug: String(doc.slug),
    excerpt: String(doc.excerpt),
    content: String(doc.content),
    category: String(doc.category),
    coverImage: String(doc.coverImage),
    readTime: String(doc.readTime),
    author: String(doc.author),
    status: doc.status as BlogItem['status'],
    views: Number(doc.views || 0),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : now,
    metaTitle: doc.metaTitle ? String(doc.metaTitle) : '',
    metaDescription: doc.metaDescription ? String(doc.metaDescription) : '',
    keywords: doc.keywords ? String(doc.keywords) : '',
    canonicalUrl: doc.canonicalUrl ? String(doc.canonicalUrl) : '',
    ogImage: doc.ogImage ? String(doc.ogImage) : '',
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : now,
  };
}

export async function getBlogsFromStore(filters?: {
  search?: string;
  category?: string;
  status?: string;
  includeDrafts?: boolean;
}): Promise<BlogItem[]> {
  try {
    const db = await connectToDatabase();
    if (!db) return [];

    const query: Record<string, unknown> = {
      status: { $ne: 'Deleted' },
    };

    if (!filters?.includeDrafts) {
      query.status = 'Published';
    }

    if (filters?.category && filters.category !== 'All') {
      query.category = filters.category;
    }

    if (filters?.status && filters.status !== 'All') {
      query.status = filters.status;
    }

    const dbDocs = await BlogPost.find(query).sort({ publishedAt: -1, createdAt: -1 }).lean();
    if (!dbDocs || dbDocs.length === 0) return [];

    let list: BlogItem[] = dbDocs.map((doc: Record<string, unknown>) => ({
      id: String(doc._id),
      title: String(doc.title || ''),
      slug: String(doc.slug || ''),
      excerpt: String(doc.excerpt || ''),
      content: String(doc.content || ''),
      category: String(doc.category || 'Engineering'),
      coverImage: String(doc.coverImage || ''),
      readTime: String(doc.readTime || '5 min read'),
      author: String(doc.author || 'Code Minerals Team'),
      status: (doc.status as BlogItem['status']) || 'Published',
      views: Number(doc.views || 0),
      publishedAt: doc.publishedAt ? new Date(doc.publishedAt as string | Date).toISOString() : new Date().toISOString(),
      metaTitle: doc.metaTitle ? String(doc.metaTitle) : '',
      metaDescription: doc.metaDescription ? String(doc.metaDescription) : '',
      keywords: doc.keywords ? String(doc.keywords) : '',
      canonicalUrl: doc.canonicalUrl ? String(doc.canonicalUrl) : '',
      ogImage: doc.ogImage ? String(doc.ogImage) : '',
      createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
    }));

    if (filters?.search) {
      const s = filters.search.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(s) ||
          item.excerpt.toLowerCase().includes(s) ||
          item.content.toLowerCase().includes(s)
      );
    }

    return list;
  } catch (err) {
    console.error('[BlogStore] MongoDB getBlogs error:', err);
    return [];
  }
}

export async function getBlogBySlugFromStore(slug: string): Promise<BlogItem | null> {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();

  try {
    const db = await connectToDatabase();
    if (!db) return null;

    const isObjectId = Boolean(cleanSlug.match(/^[0-9a-fA-F]{24}$/));
    const queryOr: Record<string, unknown>[] = [{ slug: cleanSlug }, { id: cleanSlug }];
    if (isObjectId) queryOr.push({ _id: cleanSlug });

    const doc = await BlogPost.findOne({
      $or: queryOr,
      status: { $ne: 'Deleted' },
    }).lean();

    if (!doc) return null;

    return {
      id: String(doc._id),
      title: String(doc.title || ''),
      slug: String(doc.slug || ''),
      excerpt: String(doc.excerpt || ''),
      content: String(doc.content || ''),
      category: String(doc.category || 'Engineering'),
      coverImage: String(doc.coverImage || ''),
      readTime: String(doc.readTime || '5 min read'),
      author: String(doc.author || 'Code Minerals Team'),
      status: (doc.status as BlogItem['status']) || 'Published',
      views: Number(doc.views || 0),
      publishedAt: doc.publishedAt ? new Date(doc.publishedAt as string | Date).toISOString() : new Date().toISOString(),
      metaTitle: doc.metaTitle ? String(doc.metaTitle) : '',
      metaDescription: doc.metaDescription ? String(doc.metaDescription) : '',
      keywords: doc.keywords ? String(doc.keywords) : '',
      canonicalUrl: doc.canonicalUrl ? String(doc.canonicalUrl) : '',
      ogImage: doc.ogImage ? String(doc.ogImage) : '',
      createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
    };
  } catch (err) {
    console.error('[BlogStore] MongoDB getBlogBySlug error:', err);
    return null;
  }
}

export async function updateBlogInStore(
  id: string,
  updates: Partial<BlogItem>
): Promise<boolean> {
  if (!id) return false;

  try {
    const db = await connectToDatabase();
    if (!db) return false;

    if (updates.content) {
      updates.content = autoInjectAltTags(
        updates.content,
        updates.title || 'Code Minerals Blog',
        updates.category || 'Engineering'
      );
    }

    if (updates.title && (!updates.slug || !updates.slug.trim())) {
      updates.slug = generateSlug(updates.title);
    }

    const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
    let res;
    if (isObjectId) {
      res = await BlogPost.findByIdAndUpdate(id, { $set: updates }, { new: true });
    } else {
      res = await BlogPost.findOneAndUpdate({ slug: id }, { $set: updates }, { new: true });
    }

    return Boolean(res);
  } catch (err) {
    console.error('[BlogStore] MongoDB update error:', err);
    return false;
  }
}

export async function deleteBlogFromStore(id: string): Promise<boolean> {
  if (!id) return false;

  try {
    const db = await connectToDatabase();
    if (!db) return false;

    const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
    const queryOr: Record<string, unknown>[] = [{ slug: id }, { id: id }];
    if (isObjectId) queryOr.push({ _id: id });

    const res = await BlogPost.deleteMany({ $or: queryOr });
    return res.deletedCount > 0;
  } catch (err) {
    console.error('[BlogStore] MongoDB delete error:', err);
    return false;
  }
}

export async function incrementBlogViewsInStore(slugOrId: string): Promise<number> {
  if (!slugOrId) return 0;
  const cleanKey = slugOrId.toLowerCase().trim();

  try {
    const db = await connectToDatabase();
    if (!db) return 0;

    const isObjectId = Boolean(cleanKey.match(/^[0-9a-fA-F]{24}$/));
    const queryOr: Record<string, unknown>[] = [{ slug: cleanKey }, { id: cleanKey }];
    if (isObjectId) queryOr.push({ _id: cleanKey });

    const doc = await BlogPost.findOneAndUpdate(
      { $or: queryOr, status: { $ne: 'Deleted' } },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (doc && typeof doc.views === 'number') {
      return doc.views;
    }
  } catch (err) {
    console.error('[BlogStore] MongoDB view increment error:', err);
  }

  return 0;
}
