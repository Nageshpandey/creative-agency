import { NextResponse } from 'next/server';
import { getBlogBySlugFromStore, incrementBlogViewsInStore } from '@/lib/blogStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json({ success: false, message: 'Slug is required' }, { status: 400 });
    }

    const blog = await getBlogBySlugFromStore(slug);

    if (!blog || blog.status !== 'Published') {
      return NextResponse.json({ success: false, message: 'Blog article not found' }, { status: 404 });
    }

    // Increment view count in background without blocking response
    incrementBlogViewsInStore(slug).catch((err) =>
      console.warn('[API/BLOGS/SLUG] View count increment error:', err)
    );

    return NextResponse.json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error('[API/BLOGS/SLUG] GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch article' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json({ success: false, message: 'Slug is required' }, { status: 400 });
    }

    const views = await incrementBlogViewsInStore(slug);

    return NextResponse.json({
      success: true,
      views,
    });
  } catch (error) {
    console.error('[API/BLOGS/SLUG] POST Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to increment view count' },
      { status: 500 }
    );
  }
}

