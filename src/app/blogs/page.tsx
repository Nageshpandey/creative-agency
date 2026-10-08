import type { Metadata } from 'next';
import { getBlogsFromStore } from '@/lib/blogStore';
import BlogsPageClient from '@/components/views/BlogsPageClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'SaaS & AI Engineering Journal | Tech Insights | Code Minerals',
  description:
    'Technical deep-dives on Next.js 16 App Router, Stripe multi-tenant SaaS billing, AI document extraction RAG pipelines, and Generative Engine Optimization (GEO).',
  alternates: {
    canonical: 'https://www.codeminerals.com/blogs',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/blogs',
    siteName: 'Code Minerals',
    title: 'SaaS & AI Engineering Journal | Code Minerals Insights',
    description:
      'Technical insights, engineering articles, and design perspectives from Code Minerals: Next.js 16, AI RAG workflows, SaaS architecture, and GEO optimization.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals Journal & Engineering Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SaaS & AI Engineering Journal | Code Minerals',
    description: 'Technical insights on Next.js 16, AI RAG workflows, Stripe SaaS billing, and GEO search.',
    images: ['https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

import StructuredData from '@/components/StructuredData';

export default async function BlogsPage() {
  const initialBlogs = await getBlogsFromStore({ includeDrafts: false });

  const blogCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://www.codeminerals.com/blogs/#blog',
    name: 'Code Minerals Journal & Technical Insights',
    description: 'Engineering articles, SaaS architecture deep-dives, and AI automation guides by Code Minerals.',
    url: 'https://www.codeminerals.com/blogs',
    publisher: {
      '@type': 'Organization',
      name: 'Code Minerals',
      url: 'https://www.codeminerals.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.codeminerals.com/icon.png',
      },
    },
    blogPost: initialBlogs.slice(0, 10).map((blog, idx) => ({
      '@type': 'BlogPosting',
      position: idx + 1,
      headline: blog.title,
      description: blog.excerpt,
      url: `https://www.codeminerals.com/blogs/${blog.slug}`,
      datePublished: blog.publishedAt,
      dateModified: blog.publishedAt,
      image: blog.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80',
      author: {
        '@type': 'Organization',
        name: blog.author || 'Code Minerals Team',
      },
    })),
  };

  return (
    <>
      <StructuredData data={blogCollectionSchema} />
      <BlogsPageClient initialBlogs={initialBlogs} />
    </>
  );
}

