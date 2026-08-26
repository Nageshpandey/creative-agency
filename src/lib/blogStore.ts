import fs from 'fs';
import path from 'path';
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
  publishedAt: string;
  createdAt: string;
}

const LOCAL_BLOGS_PATH = path.join(process.cwd(), 'src', 'data', 'blogs.json');

function getLocalBlogs(): BlogItem[] {
  try {
    if (!fs.existsSync(LOCAL_BLOGS_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(LOCAL_BLOGS_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[BlogStore] Error reading local JSON:', err);
    return [];
  }
}

function saveLocalBlogs(blogs: BlogItem[]) {
  try {
    const dir = path.dirname(LOCAL_BLOGS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_BLOGS_PATH, JSON.stringify(blogs, null, 2), 'utf-8');
  } catch (err) {
    console.error('[BlogStore] Error writing local JSON:', err);
  }
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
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
}): Promise<BlogItem> {
  const finalSlug = data.slug && data.slug.trim() ? generateSlug(data.slug) : generateSlug(data.title);
  const now = new Date().toISOString();

  const newItem: BlogItem = {
    id: `blog_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: data.title.trim(),
    slug: finalSlug,
    excerpt: data.excerpt.trim(),
    content: data.content,
    category: data.category || 'Engineering',
    coverImage: data.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    readTime: data.readTime || '5 min read',
    author: data.author || 'Code Minerals Team',
    status: data.status || 'Published',
    publishedAt: now,
    createdAt: now,
  };

  // Always save to local JSON file for instant offline / local dev support
  const localList = getLocalBlogs();
  localList.unshift(newItem);
  saveLocalBlogs(localList);

  // Also save to MongoDB if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      await BlogPost.create({
        title: newItem.title,
        slug: newItem.slug,
        excerpt: newItem.excerpt,
        content: newItem.content,
        category: newItem.category,
        coverImage: newItem.coverImage,
        readTime: newItem.readTime,
        author: newItem.author,
        status: newItem.status,
      });
    }
  } catch (err) {
    console.warn('[BlogStore] Could not write to MongoDB, saved to local store:', err);
  }

  return newItem;
}

export async function getBlogsFromStore(filters?: {
  search?: string;
  category?: string;
  status?: string;
  includeDrafts?: boolean;
}): Promise<BlogItem[]> {
  let list: BlogItem[] = [];

  try {
    const db = await connectToDatabase();
    if (db) {
      const query: Record<string, unknown> = {};
      if (!filters?.includeDrafts) {
        query.status = 'Published';
      }
      const dbDocs = await BlogPost.find(query).sort({ publishedAt: -1 }).lean();
      if (dbDocs && dbDocs.length > 0) {
        list = dbDocs.map((doc: Record<string, unknown>) => ({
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
          publishedAt: doc.publishedAt ? new Date(doc.publishedAt as string | Date).toISOString() : new Date().toISOString(),
          createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
        }));
      }
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB fetch fallback to local store:', err);
  }

  if (list.length === 0) {
    list = getLocalBlogs();
    if (!filters?.includeDrafts) {
      list = list.filter((b) => b.status === 'Published');
    }
  }

  // Apply filters
  if (filters?.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(
      (item) =>
        item.title.toLowerCase().includes(s) ||
        item.excerpt.toLowerCase().includes(s) ||
        item.content.toLowerCase().includes(s)
    );
  }

  if (filters?.category && filters.category !== 'All') {
    list = list.filter((item) => item.category === filters.category);
  }

  if (filters?.status && filters.status !== 'All') {
    list = list.filter((item) => item.status === filters.status);
  }

  return list;
}

export async function getBlogBySlugFromStore(slug: string): Promise<BlogItem | null> {
  const allBlogs = await getBlogsFromStore({ includeDrafts: true });
  const found = allBlogs.find((b) => b.slug === slug.toLowerCase());
  return found || null;
}

export async function updateBlogInStore(
  id: string,
  updates: Partial<BlogItem>
): Promise<boolean> {
  let updated = false;

  // Local JSON update
  const localList = getLocalBlogs();
  const idx = localList.findIndex((item) => item.id === id);
  if (idx !== -1) {
    localList[idx] = {
      ...localList[idx],
      ...updates,
      slug: updates.title && (!updates.slug || !updates.slug.trim()) ? generateSlug(updates.title) : updates.slug || localList[idx].slug,
    };
    saveLocalBlogs(localList);
    updated = true;
  }

  // MongoDB update if valid ObjectId
  try {
    const db = await connectToDatabase();
    if (db && id.match(/^[0-9a-fA-F]{24}$/)) {
      await BlogPost.findByIdAndUpdate(id, updates);
      updated = true;
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB update fallback error:', err);
  }

  return updated;
}

export async function deleteBlogFromStore(id: string): Promise<boolean> {
  let deleted = false;

  // Local JSON delete
  const localList = getLocalBlogs();
  const filtered = localList.filter((item) => item.id !== id);
  if (filtered.length !== localList.length) {
    saveLocalBlogs(filtered);
    deleted = true;
  }

  // MongoDB delete
  try {
    const db = await connectToDatabase();
    if (db && id.match(/^[0-9a-fA-F]{24}$/)) {
      await BlogPost.findByIdAndDelete(id);
      deleted = true;
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB delete fallback error:', err);
  }

  return deleted;
}
