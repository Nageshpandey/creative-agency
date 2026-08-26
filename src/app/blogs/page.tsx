import type { Metadata } from 'next';
import BlogsPageClient from '@/components/views/BlogsPageClient';

export const metadata: Metadata = {
  title: 'Engineering & Design Journal | Code Minerals',
  description:
    'Deep dives on Next.js, full-stack web architecture, server actions, SaaS scalability, AI workflows, and graphic design systems.',
  alternates: {
    canonical: 'https://www.codeminerals.com/blogs',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/blogs',
    siteName: 'Code Minerals',
    title: 'Engineering & Design Journal | Code Minerals',
    description:
      'Technical insights, engineering articles, and design perspectives from Code Minerals: Next.js, AI workflows, SaaS architecture, and design systems.',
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
    title: 'Engineering & Design Journal | Code Minerals',
    description: 'Technical insights on Next.js, AI workflows, SaaS, and graphic design systems.',
    images: ['https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function BlogsPage() {
  return <BlogsPageClient />;
}
