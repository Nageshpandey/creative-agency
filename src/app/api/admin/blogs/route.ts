import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getBlogsFromStore,
  addBlogToStore,
  updateBlogInStore,
  deleteBlogFromStore,
} from '@/lib/blogStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function notifySearchEngines(slug?: string) {
  try {
    const sitemapUrl = encodeURIComponent('https://www.codeminerals.com/sitemap.xml');

    // 1. Ping Google Sitemap
    fetch(`https://www.google.com/ping?sitemap=${sitemapUrl}`).catch(() => {});

    // 2. Ping Bing Sitemap
    fetch(`https://www.bing.com/ping?sitemap=${sitemapUrl}`).catch(() => {});

    // 3. IndexNow API for instant bot dispatch (Bing, Yandex, Seznam, Naver)
    const urlList = [
      'https://www.codeminerals.com/sitemap.xml',
      'https://www.codeminerals.com/feed.xml',
      'https://www.codeminerals.com/blogs',
      'https://www.codeminerals.com/blogs/latest',
      'https://www.codeminerals.com/',
    ];
    if (slug) {
      urlList.unshift(`https://www.codeminerals.com/blogs/${slug}`);
    }

    fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host: 'www.codeminerals.com',
        key: 'e8d24b61cf944a9ba1c93f0b2f5c7634',
        keyLocation: 'https://www.codeminerals.com/e8d24b61cf944a9ba1c93f0b2f5c7634.txt',
        urlList,
      }),
    }).catch(() => {});
  } catch (err) {
    console.warn('[API/ADMIN/BLOGS] Search engine notification warning:', err);
  }
}

function purgeBlogCache(slug?: string) {
  try {
    revalidatePath('/sitemap.xml');
    revalidatePath('/sitemap');
    revalidatePath('/feed.xml');
    revalidatePath('/blogs');
    revalidatePath('/blogs/latest');
    revalidatePath('/');
    if (slug) {
      revalidatePath(`/blogs/${slug}`);
    }
  } catch (err) {
    console.warn('[API/ADMIN/BLOGS] Cache revalidation warning:', err);
  }

  // Automatically notify search engines in background
  notifySearchEngines(slug);
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;
    const status = searchParams.get('status') || undefined;

    const blogs = await getBlogsFromStore({
      search,
      category,
      status,
      includeDrafts: true, // Admins see both Drafts and Published
    });

    return NextResponse.json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.error('[API/ADMIN/BLOGS] GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      slug,
      excerpt,
      content,
      category,
      coverImage,
      readTime,
      author,
      status,
      metaTitle,
      metaDescription,
      keywords,
      canonicalUrl,
      ogImage,
    } = body;

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { success: false, message: 'Title, Excerpt, and Content are required.' },
        { status: 400 }
      );
    }

    const createdBlog = await addBlogToStore({
      title,
      slug,
      excerpt,
      content,
      category: category || 'Engineering',
      coverImage,
      readTime,
      author,
      status: status || 'Published',
      metaTitle,
      metaDescription,
      keywords,
      canonicalUrl,
      ogImage,
    });

    // Revalidate sitemap & blog cache
    purgeBlogCache(createdBlog.slug);

    return NextResponse.json({
      success: true,
      message: 'Blog post created successfully!',
      blog: createdBlog,
    });
  } catch (error) {
    console.error('[API/ADMIN/BLOGS] POST Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Blog ID is required' }, { status: 400 });
    }

    const updated = await updateBlogInStore(id, updates);

    if (updated) {
      purgeBlogCache(updates.slug);
      return NextResponse.json({ success: true, message: 'Blog post updated successfully!' });
    } else {
      return NextResponse.json({ success: false, message: 'Blog post not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('[API/ADMIN/BLOGS] PATCH Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'Blog ID is required' }, { status: 400 });
    }

    const deleted = await deleteBlogFromStore(id);

    if (deleted) {
      purgeBlogCache();
      return NextResponse.json({ success: true, message: 'Blog post deleted successfully!' });
    } else {
      return NextResponse.json({ success: false, message: 'Blog post not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('[API/ADMIN/BLOGS] DELETE Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}
