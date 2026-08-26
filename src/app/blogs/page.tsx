import type { Metadata } from 'next';
import BlogsPageClient from '@/components/views/BlogsPageClient';

export const metadata: Metadata = {
  title: 'Engineering & Design Journal | Code Minerals',
  description:
    'Deep dives on Next.js, full-stack web architecture, server actions, SaaS scalability, AI workflows, and graphic design systems.',
  alternates: {
    canonical: 'https://www.codeminerals.com/blogs',
  },
};

export default function BlogsPage() {
  return <BlogsPageClient />;
}
