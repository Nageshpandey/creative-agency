import { NextResponse } from 'next/server';
import { getBlogsFromStore } from '@/lib/blogStore';

export const dynamic = 'force-dynamic';
export const revalidate = 3600; // 1 hour ISR cache

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl = 'https://www.codeminerals.com';

  let blogs: any[] = [];
  try {
    blogs = await getBlogsFromStore({ includeDrafts: false });
  } catch (err) {
    console.error('[RSS Feed] Error loading blogs:', err);
  }

  const latestBuildDate = blogs[0]?.publishedAt
    ? new Date(blogs[0].publishedAt).toUTCString()
    : new Date().toUTCString();

  const itemsXml = blogs
    .map((blog) => {
      const blogUrl = `${baseUrl}/blogs/${blog.slug}`;
      const pubDate = new Date(blog.publishedAt || blog.createdAt || Date.now()).toUTCString();
      const title = escapeXml(blog.title || '');
      const excerpt = escapeXml(blog.excerpt || '');
      const author = escapeXml(blog.author || 'Code Minerals Team');
      const category = escapeXml(blog.category || 'Technology');

      return `
    <item>
      <title>${title}</title>
      <link>${blogUrl}</link>
      <guid isPermaLink="true">${blogUrl}</guid>
      <description>${excerpt}</description>
      <category>${category}</category>
      <author>hello@codeminerals.com (${author})</author>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Code Minerals | Software Engineering, SaaS &amp; AI Journal</title>
    <link>${baseUrl}/blogs</link>
    <description>Latest technical insights, architecture guides, and digital engineering publications by Code Minerals.</description>
    <language>en-us</language>
    <lastBuildDate>${latestBuildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${baseUrl}/icon.png</url>
      <title>Code Minerals Journal</title>
      <link>${baseUrl}</link>
    </image>${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
