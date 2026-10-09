import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { getBlogsFromStore } from '@/lib/blogStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  let title = 'Our Latest Blog: Engineering Perspectives & AI Guides | Code Minerals';
  let description =
    'Read the latest published engineering article, SaaS architecture case study, and AI workflows from Code Minerals.';
  let canonicalUrl = 'https://www.codeminerals.com/blogs/latest';

  try {
    const blogs = await getBlogsFromStore({ includeDrafts: false });
    const latest = blogs[0];
    if (latest) {
      title = `Our Latest Blog: ${latest.title} | Code Minerals`;
      description = latest.excerpt || description;
      canonicalUrl = `https://www.codeminerals.com/blogs/${latest.slug}`;
    }
  } catch (err) {
    console.error('[LatestBlog] generateMetadata error:', err);
  }

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: 'https://www.codeminerals.com/blogs/latest',
      title,
      description,
      siteName: 'Code Minerals',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LatestBlogPage() {
  try {
    const blogs = await getBlogsFromStore({ includeDrafts: false });
    const latest = blogs[0];
    if (latest && latest.slug) {
      redirect(`/blogs/${latest.slug}`);
    }
  } catch (err) {
    // If redirect throws NEXT_REDIRECT, rethrow
    if (err && typeof err === 'object' && 'digest' in err) {
      throw err;
    }
    console.error('[LatestBlogPage] Error redirecting to latest blog:', err);
  }

  redirect('/blogs');
}
