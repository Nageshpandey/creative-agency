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
  views?: number;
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
}): Promise<BlogItem> {
  const finalSlug = data.slug && data.slug.trim() ? generateSlug(data.slug) : generateSlug(data.title);
  const now = new Date().toISOString();
  const processedContent = autoInjectAltTags(data.content, data.title, data.category);

  const newItem: BlogItem = {
    id: `blog_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: data.title.trim(),
    slug: finalSlug,
    excerpt: data.excerpt.trim(),
    content: processedContent,
    category: data.category || 'Engineering',
    coverImage: data.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    readTime: data.readTime || '5 min read',
    author: data.author || 'Code Minerals Team',
    status: data.status || 'Published',
    publishedAt: now,
    createdAt: now,
  };

  // Save to local JSON
  const localList = getLocalBlogs();
  localList.unshift(newItem);
  saveLocalBlogs(localList);

  // Save to MongoDB if connected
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

const deletedBlogIds = new Set<string>();

async function seedMongoIfEmpty() {
  try {
    const db = await connectToDatabase();
    if (!db) return;
    const count = await BlogPost.countDocuments({ status: { $ne: 'Deleted' } });
    if (count === 0) {
      const localList = getLocalBlogs();
      if (localList.length > 0) {
        console.log(`[BlogStore] Auto-seeding MongoDB with ${localList.length} blogs from local JSON...`);
        const docsToInsert = localList.map((item) => ({
          title: item.title,
          slug: item.slug,
          excerpt: item.excerpt,
          content: item.content,
          category: item.category,
          coverImage: item.coverImage,
          readTime: item.readTime,
          author: item.author,
          status: item.status,
          views: item.views || 0,
          publishedAt: item.publishedAt ? new Date(item.publishedAt) : new Date(),
          createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
        }));
        await BlogPost.insertMany(docsToInsert, { ordered: false });
        console.log('[BlogStore] MongoDB auto-seeding completed!');
      }
    }
  } catch (err) {
    console.warn('[BlogStore] Auto-seeding MongoDB warning:', err);
  }
}

export async function getBlogsFromStore(filters?: {
  search?: string;
  category?: string;
  status?: string;
  includeDrafts?: boolean;
}): Promise<BlogItem[]> {
  const localList = getLocalBlogs();
  let dbList: BlogItem[] = [];

  try {
    const fetchDbBlogsPromise = async (): Promise<BlogItem[]> => {
      const db = await connectToDatabase();
      if (!db) return [];
      await seedMongoIfEmpty();
      const query: Record<string, unknown> = {};
      if (!filters?.includeDrafts) {
        query.status = 'Published';
      }
      const dbDocs = await BlogPost.find(query).sort({ publishedAt: -1 }).lean();
      if (!dbDocs || dbDocs.length === 0) return [];
      return dbDocs.map((doc: Record<string, unknown>) => ({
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
        createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
      }));
    };

    const timeoutPromise = new Promise<BlogItem[]>((resolve) =>
      setTimeout(() => {
        console.warn('[BlogStore] MongoDB query timed out (1500ms), falling back to local store');
        resolve([]);
      }, 1500)
    );

    dbList = await Promise.race([fetchDbBlogsPromise(), timeoutPromise]);
  } catch (err) {
    console.warn('[BlogStore] MongoDB fetch fallback to local store:', err);
  }

  // Merge dbList and localList (avoiding duplicates by slug/id)
  const combinedMap = new Map<string, BlogItem>();

  // 1. Add Local items first
  for (const item of localList) {
    const key = (item.slug || item.id).toLowerCase();
    if (
      !deletedBlogIds.has(item.id) &&
      !deletedBlogIds.has(item.slug) &&
      item.status !== ('Deleted' as any)
    ) {
      if (filters?.includeDrafts || item.status === 'Published') {
        combinedMap.set(key, item);
      }
    }
  }

  // 2. Overlay DB items (take priority if present in DB)
  for (const item of dbList) {
    const key = (item.slug || item.id).toLowerCase();
    if (item.status !== ('Deleted' as any) && !deletedBlogIds.has(item.id) && !deletedBlogIds.has(item.slug)) {
      combinedMap.set(key, item);
    }
  }

  let list = Array.from(combinedMap.values());

  // Filter out any tombstoned / deleted blogs
  list = list.filter(
    (b) => b.status !== ('Deleted' as any) && !deletedBlogIds.has(b.id) && !deletedBlogIds.has(b.slug)
  );

  // Draft filter
  if (!filters?.includeDrafts) {
    list = list.filter((b) => b.status === 'Published');
  }

  // Apply search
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
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();

  // 1. Check local JSON first
  const localList = getLocalBlogs();
  const localFound = localList.find((b) => b.slug === cleanSlug || b.id === slug);
  if (
    localFound &&
    localFound.status !== ('Deleted' as any) &&
    !deletedBlogIds.has(localFound.id) &&
    !deletedBlogIds.has(localFound.slug)
  ) {
    return localFound;
  }

  // 2. Direct MongoDB findOne by slug with 1s timeout
  try {
    const fetchDbSinglePromise = async (): Promise<BlogItem | null> => {
      const db = await connectToDatabase();
      if (!db) return null;
      const isObjectId = Boolean(slug.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ slug: cleanSlug }, { id: slug }];
      if (isObjectId) queryOr.push({ _id: slug });

      const doc = await BlogPost.findOne({ $or: queryOr }).lean();
      if (!doc || doc.status === 'Deleted') return null;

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
        createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
      };
    };

    const timeoutPromise = new Promise<BlogItem | null>((resolve) =>
      setTimeout(() => resolve(null), 1000)
    );

    const dbFound = await Promise.race([fetchDbSinglePromise(), timeoutPromise]);
    if (dbFound && !deletedBlogIds.has(dbFound.id) && !deletedBlogIds.has(dbFound.slug)) {
      return dbFound;
    }
  } catch (err) {
    console.warn('[BlogStore] Single blog fetch error:', err);
  }

  return localFound || null;
}

export async function updateBlogInStore(
  id: string,
  updates: Partial<BlogItem>
): Promise<boolean> {
  let updated = false;

  const localList = getLocalBlogs();
  const idx = localList.findIndex((item) => item.id === id || item.slug === id);

  if (updates.content) {
    const targetTitle = updates.title || (idx !== -1 ? localList[idx].title : 'Code Minerals Blog');
    const targetCategory = updates.category || (idx !== -1 ? localList[idx].category : 'Engineering');
    updates.content = autoInjectAltTags(updates.content, targetTitle, targetCategory);
  }
  if (idx !== -1) {
    localList[idx] = {
      ...localList[idx],
      ...updates,
      slug: updates.title && (!updates.slug || !updates.slug.trim()) ? generateSlug(updates.title) : updates.slug || localList[idx].slug,
    };
    saveLocalBlogs(localList);
    updated = true;
  }

  // MongoDB update
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = id.match(/^[0-9a-fA-F]{24}$/);
      if (isObjectId) {
        await BlogPost.findByIdAndUpdate(id, updates);
        updated = true;
      } else {
        const targetSlug = updates.slug || (idx !== -1 ? localList[idx].slug : null);
        if (targetSlug) {
          await BlogPost.findOneAndUpdate({ slug: targetSlug }, updates);
          updated = true;
        }
      }
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB update fallback error:', err);
  }

  return updated;
}

export async function deleteBlogFromStore(id: string): Promise<boolean> {
  if (!id) return false;

  const localList = getLocalBlogs();
  const targetItem = localList.find((item) => item.id === id || item.slug === id);
  const targetSlug = targetItem?.slug || id;

  // Mark in-memory set so current runtime process immediately excludes it
  deletedBlogIds.add(id);
  deletedBlogIds.add(targetSlug);
  if (targetItem?.id) deletedBlogIds.add(targetItem.id);

  // Try updating local file (works in local dev, fails silently on read-only serverless)
  const filtered = localList.filter(
    (item) => item.id !== id && item.slug !== id && (targetSlug ? item.slug !== targetSlug : true)
  );

  if (filtered.length !== localList.length) {
    saveLocalBlogs(filtered);
  }

  // Sync deletion / tombstone to MongoDB
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ id: id }, { slug: id }];
      if (targetSlug) queryOr.push({ slug: targetSlug });
      if (isObjectId) queryOr.push({ _id: id });

      // Delete existing records
      await BlogPost.deleteMany({ $or: queryOr });

      // Store deletion tombstone so serverless cold starts across Vercel know this item is deleted
      await BlogPost.updateOne(
        { slug: targetSlug },
        {
          $set: {
            title: `[Deleted ${targetSlug}]`,
            slug: targetSlug,
            status: 'Deleted',
            excerpt: 'Deleted',
            content: 'Deleted',
          },
        },
        { upsert: true }
      );
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB delete sync warning:', err);
  }

  return true;
}

export async function incrementBlogViewsInStore(slugOrId: string): Promise<number> {
  if (!slugOrId) return 0;

  const cleanKey = slugOrId.toLowerCase().trim();
  let updatedViews = 1;

  // Local JSON view count update
  const localList = getLocalBlogs();
  const idx = localList.findIndex((item) => item.id === slugOrId || item.slug === cleanKey);
  if (idx !== -1) {
    const current = localList[idx].views || 0;
    localList[idx].views = current + 1;
    updatedViews = localList[idx].views!;
    saveLocalBlogs(localList);
  }

  // MongoDB view count increment
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(slugOrId.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ slug: cleanKey }, { id: slugOrId }];
      if (isObjectId) queryOr.push({ _id: slugOrId });

      const doc = await BlogPost.findOneAndUpdate(
        { $or: queryOr },
        { $inc: { views: 1 } },
        { new: true }
      ).lean();

      if (doc && typeof doc.views === 'number') {
        updatedViews = doc.views;
      }
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB view increment error:', err);
  }

  return updatedViews;
}
