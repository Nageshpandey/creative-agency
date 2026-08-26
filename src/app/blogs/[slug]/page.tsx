import type { Metadata } from 'next';
import { getBlogBySlugFromStore } from '@/lib/blogStore';
import BlogDetailClient from '@/components/views/BlogDetailClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlugFromStore(slug);

  if (!blog || blog.status !== 'Published') {
    return {
      title: 'Article Not Found | Code Minerals',
    };
  }

  return {
    title: `${blog.title} | Code Minerals Journal`,
    description: blog.excerpt,
    alternates: {
      canonical: `https://www.codeminerals.com/blogs/${slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: 'article',
      publishedTime: blog.publishedAt,
      authors: [blog.author || 'Code Minerals Team'],
      images: [blog.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'],
    },
  };
}

export default function SingleBlogPostPage() {
  return <BlogDetailClient />;
}
