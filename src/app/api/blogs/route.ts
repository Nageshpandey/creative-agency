import { NextResponse } from 'next/server';
import { getBlogsFromStore } from '@/lib/blogStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;

    const blogs = await getBlogsFromStore({
      search,
      category,
      includeDrafts: false, // Only published articles for public API
    });

    return NextResponse.json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.error('[API/BLOGS] GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}
