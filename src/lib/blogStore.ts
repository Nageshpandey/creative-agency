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
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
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

export function deriveOptimalSeoMetadata(
  title: string,
  excerpt: string,
  category?: string,
  content?: string,
  slug?: string
) {
  const cleanTitle = (title || '').trim();
  const cleanCategory = (category || 'Engineering').trim();
  const cleanExcerpt = (excerpt || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  // 1. Meta Title (Ideal: 50-60 characters, with Code Minerals branding)
  const RANGE = { min: 50, max: 60 };
  const SITE_NAME = 'Code Minerals';
  const distance = (len: number) => Math.max(RANGE.min - len, len - RANGE.max, 0);

  const candidates = [
    `${cleanTitle} | ${SITE_NAME}`,
    cleanTitle.length > 42 ? `${cleanTitle.slice(0, 42).trim()} | ${SITE_NAME}` : `${cleanTitle} | ${SITE_NAME}`,
    cleanTitle.length < 35 ? `${cleanTitle} Architecture & Guide | ${SITE_NAME}` : `${cleanTitle} | ${SITE_NAME}`,
    cleanTitle,
  ];

  const optimalTitle = candidates.reduce((best, t) => (distance(t.length) < distance(best.length) ? t : best));

  // 2. Meta Description (Ideal: 130-158 characters)
  let optimalDesc = cleanExcerpt;
  if (optimalDesc.length > 158) {
    optimalDesc = optimalDesc.slice(0, 155).trim() + '...';
  } else if (optimalDesc.length < 125 && optimalDesc.length > 0) {
    optimalDesc = `${optimalDesc} Read architectural patterns, production benchmarks, and engineering insights from Code Minerals.`.slice(0, 155);
  } else if (!optimalDesc) {
    optimalDesc = `${cleanTitle} - Explore software engineering patterns, scalable architecture, and development insights from Code Minerals studio.`.slice(0, 155);
  }

  // 3. Keywords
  const baseKeywords = [
    cleanCategory,
    'Code Minerals',
    'Software Engineering Agency',
    'Full Stack Development',
    'Next.js 16',
    'SaaS Architecture',
    'AI Solutions',
  ];
  if (cleanTitle) {
    cleanTitle.split(/\s+/).forEach((w) => {
      const cleanW = w.replace(/[^a-zA-Z0-9]/g, '');
      if (cleanW.length > 3 && !baseKeywords.includes(cleanW)) {
        baseKeywords.push(cleanW);
      }
    });
  }
  const optimalKeywords = baseKeywords.slice(0, 9).join(', ');

  // 4. Canonical & OG Image
  const finalSlug = slug || generateSlug(cleanTitle);
  const canonicalUrl = `https://www.codeminerals.com/blogs/${finalSlug}`;
  const ogImage = `https://www.codeminerals.com/blogs/${finalSlug}/opengraph-image`;

  // 5. Reading Time
  const cleanContent = (content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = cleanContent ? cleanContent.split(' ').length : 0;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  return {
    metaTitle: optimalTitle,
    metaDescription: optimalDesc,
    keywords: optimalKeywords,
    canonicalUrl,
    ogImage,
    readTime,
  };
}

// In-memory set of deleted IDs for immediate tombstoning
const deletedBlogIds = new Set<string>();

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

  // Automatically derive best-in-class SEO values whenever not fully specified
  const seo = deriveOptimalSeoMetadata(data.title, data.excerpt, data.category, processedContent, finalSlug);

  const finalMetaTitle =
    data.metaTitle && data.metaTitle.trim().length >= 40
      ? data.metaTitle.trim()
      : seo.metaTitle;

  const finalMetaDesc =
    data.metaDescription && data.metaDescription.trim().length >= 100
      ? data.metaDescription.trim()
      : seo.metaDescription;

  const finalKeywords =
    data.keywords && data.keywords.trim().length >= 5
      ? data.keywords.trim()
      : seo.keywords;

  const finalCanonical =
    data.canonicalUrl && data.canonicalUrl.trim().startsWith('http')
      ? data.canonicalUrl.trim()
      : seo.canonicalUrl;

  const finalOgImage =
    data.ogImage && data.ogImage.trim().startsWith('http')
      ? data.ogImage.trim()
      : data.coverImage && data.coverImage.startsWith('http')
      ? data.coverImage
      : seo.ogImage;

  const finalReadTime =
    data.readTime && data.readTime.includes('min')
      ? data.readTime
      : seo.readTime;

  const newItem: BlogItem = {
    id: `blog_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: data.title.trim(),
    slug: finalSlug,
    excerpt: data.excerpt.trim(),
    content: processedContent,
    category: data.category || 'Engineering',
    coverImage: data.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    readTime: finalReadTime,
    author: data.author && data.author.trim() ? data.author.trim() : 'Code Minerals Team',
    status: data.status || 'Published',
    views: 0,
    publishedAt: now,
    metaTitle: finalMetaTitle,
    metaDescription: finalMetaDesc,
    keywords: finalKeywords,
    canonicalUrl: finalCanonical,
    ogImage: finalOgImage,
    createdAt: now,
  };

  const isMongoConfigured = Boolean(process.env.MONGODB_URI);

  // If MongoDB is configured, save to MongoDB as primary source of truth
  if (isMongoConfigured) {
    try {
      const db = await connectToDatabase();
      if (db) {
        const doc = await BlogPost.findOneAndUpdate(
          { slug: finalSlug },
          {
            $set: {
              title: newItem.title,
              slug: newItem.slug,
              excerpt: newItem.excerpt,
              content: newItem.content,
              category: newItem.category,
              coverImage: newItem.coverImage,
              readTime: newItem.readTime,
              author: newItem.author,
              status: newItem.status,
              views: newItem.views || 0,
              publishedAt: new Date(newItem.publishedAt),
              metaTitle: newItem.metaTitle || '',
              metaDescription: newItem.metaDescription || '',
              keywords: newItem.keywords || '',
              canonicalUrl: newItem.canonicalUrl || '',
              ogImage: newItem.ogImage || '',
              createdAt: new Date(newItem.createdAt),
            },
          },
          { upsert: true, new: true }
        );
        if (doc?._id) {
          newItem.id = String(doc._id);
        }
      }
    } catch (err) {
      console.warn('[BlogStore] Error saving to MongoDB:', err);
    }
  } else {
    // Only persist to local JSON in local dev mode when MongoDB is not configured
    const localList = getLocalBlogs();
    const filteredLocal = localList.filter((b) => b.slug !== finalSlug);
    filteredLocal.unshift(newItem);
    saveLocalBlogs(filteredLocal);
  }

  return newItem;
}

export async function getBlogsFromStore(filters?: {
  search?: string;
  category?: string;
  status?: string;
  includeDrafts?: boolean;
}): Promise<BlogItem[]> {
  const isMongoConfigured = Boolean(process.env.MONGODB_URI);

  // 1. LIVE / MONGODB MODE: Fetch exclusively from database, never merge static local blogs
  if (isMongoConfigured) {
    try {
      const db = await connectToDatabase();
      if (db) {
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

        if (filters?.search) {
          const s = filters.search.trim();
          query.$or = [
            { title: { $regex: s, $options: 'i' } },
            { excerpt: { $regex: s, $options: 'i' } },
            { content: { $regex: s, $options: 'i' } },
          ];
        }

        const dbDocs = await BlogPost.find(query).sort({ publishedAt: -1, createdAt: -1 }).lean();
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
          metaTitle: doc.metaTitle ? String(doc.metaTitle) : '',
          metaDescription: doc.metaDescription ? String(doc.metaDescription) : '',
          keywords: doc.keywords ? String(doc.keywords) : '',
          canonicalUrl: doc.canonicalUrl ? String(doc.canonicalUrl) : '',
          ogImage: doc.ogImage ? String(doc.ogImage) : '',
          createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
        }));
      }
    } catch (err) {
      console.warn('[BlogStore] MongoDB getBlogs error:', err);
      return [];
    }
    return [];
  }

  // 2. OFFLINE LOCAL DEV FALLBACK: Only used when MONGODB_URI is absent in local dev environment
  const localList = getLocalBlogs();
  let list = localList.filter(
    (b) => (b.status as string) !== 'Deleted' && !deletedBlogIds.has(b.id) && !deletedBlogIds.has(b.slug)
  );

  if (!filters?.includeDrafts) {
    list = list.filter((b) => b.status === 'Published');
  }

  if (filters?.category && filters.category !== 'All') {
    list = list.filter((item) => item.category === filters.category);
  }

  if (filters?.status && filters.status !== 'All') {
    list = list.filter((item) => item.status === filters.status);
  }

  if (filters?.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(
      (item) =>
        item.title.toLowerCase().includes(s) ||
        item.excerpt.toLowerCase().includes(s) ||
        item.content.toLowerCase().includes(s)
    );
  }

  list.sort((a, b) => {
    const dateA = new Date(a.publishedAt || a.createdAt).getTime();
    const dateB = new Date(b.publishedAt || b.createdAt).getTime();
    return dateB - dateA;
  });

  return list;
}

export async function getBlogBySlugFromStore(slug: string): Promise<BlogItem | null> {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  const isMongoConfigured = Boolean(process.env.MONGODB_URI);

  // 1. LIVE / MONGODB MODE: Fetch directly from database, never fallback to static demo blogs
  if (isMongoConfigured) {
    try {
      const db = await connectToDatabase();
      if (db) {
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
      }
    } catch (err) {
      console.warn('[BlogStore] MongoDB getBlogBySlug error:', err);
      return null;
    }
    return null;
  }

  // 2. OFFLINE LOCAL DEV FALLBACK: Only used when MONGODB_URI is absent in local dev environment
  const localList = getLocalBlogs();
  const localFound = localList.find((b) => b.slug.toLowerCase() === cleanSlug || b.id === slug);
  if (
    localFound &&
    (localFound.status as string) !== 'Deleted' &&
    !deletedBlogIds.has(localFound.id) &&
    !deletedBlogIds.has(localFound.slug)
  ) {
    return localFound;
  }

  return null;
}

export async function updateBlogInStore(
  id: string,
  updates: Partial<BlogItem>
): Promise<boolean> {
  if (!id) return false;
  let updated = false;

  const localList = getLocalBlogs();
  const idx = localList.findIndex((item) => item.id === id || item.slug === id);

  const existing = idx !== -1 ? localList[idx] : null;
  const currentTitle = updates.title || existing?.title || '';
  const currentExcerpt = updates.excerpt || existing?.excerpt || '';
  const currentCategory = updates.category || existing?.category || 'Engineering';
  const currentContent = updates.content || existing?.content || '';
  const currentSlug = updates.slug || existing?.slug || generateSlug(currentTitle);

  if (currentTitle) {
    const seo = deriveOptimalSeoMetadata(currentTitle, currentExcerpt, currentCategory, currentContent, currentSlug);

    if (!updates.metaTitle && (!existing?.metaTitle || existing.metaTitle.length < 40)) {
      updates.metaTitle = seo.metaTitle;
    }
    if (!updates.metaDescription && (!existing?.metaDescription || existing.metaDescription.length < 100)) {
      updates.metaDescription = seo.metaDescription;
    }
    if (!updates.keywords && (!existing?.keywords || existing.keywords.length < 5)) {
      updates.keywords = seo.keywords;
    }
    if (!updates.canonicalUrl && !existing?.canonicalUrl) {
      updates.canonicalUrl = seo.canonicalUrl;
    }
    if (!updates.ogImage && !existing?.ogImage) {
      updates.ogImage = seo.ogImage;
    }
    if (!updates.readTime && !existing?.readTime) {
      updates.readTime = seo.readTime;
    }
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

  // MongoDB update if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
      let res;
      if (isObjectId) {
        res = await BlogPost.findByIdAndUpdate(id, { $set: updates }, { new: true });
      } else {
        const targetSlug = updates.slug || (idx !== -1 ? localList[idx].slug : id);
        res = await BlogPost.findOneAndUpdate({ slug: targetSlug }, { $set: updates }, { new: true });
      }
      if (res) updated = true;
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

  deletedBlogIds.add(id);
  deletedBlogIds.add(targetSlug);
  if (targetItem?.id) deletedBlogIds.add(targetItem.id);

  const filtered = localList.filter(
    (item) => item.id !== id && item.slug !== id && (targetSlug ? item.slug !== targetSlug : true)
  );

  if (filtered.length !== localList.length) {
    saveLocalBlogs(filtered);
  }

  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ slug: id }, { id: id }];
      if (targetSlug) queryOr.push({ slug: targetSlug });
      if (isObjectId) queryOr.push({ _id: id });

      await BlogPost.deleteMany({ $or: queryOr });
    }
  } catch (err) {
    console.warn('[BlogStore] MongoDB delete error:', err);
  }

  return true;
}

export async function incrementBlogViewsInStore(slugOrId: string): Promise<number> {
  if (!slugOrId) return 0;

  const cleanKey = slugOrId.toLowerCase().trim();
  let updatedViews = 1;

  // 1. Local JSON view count update
  const localList = getLocalBlogs();
  const idx = localList.findIndex((item) => item.id === slugOrId || item.slug.toLowerCase() === cleanKey);
  if (idx !== -1) {
    const current = localList[idx].views || 0;
    localList[idx].views = current + 1;
    updatedViews = localList[idx].views!;
    saveLocalBlogs(localList);
  }

  // 2. MongoDB view count increment
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(slugOrId.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ slug: cleanKey }, { id: slugOrId }];
      if (isObjectId) queryOr.push({ _id: slugOrId });

      const doc = await BlogPost.findOneAndUpdate(
        { $or: queryOr, status: { $ne: 'Deleted' } },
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
