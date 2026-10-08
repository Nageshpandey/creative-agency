import type { Metadata } from 'next';
import { getBlogBySlugFromStore } from '@/lib/blogStore';
import BlogDetailClient from '@/components/views/BlogDetailClient';
import StructuredData from '@/components/StructuredData';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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

  const rawOgImg = blog.ogImage && blog.ogImage.trim() ? blog.ogImage.trim() : blog.coverImage;
  const coverImg = rawOgImg
    ? rawOgImg.startsWith('http')
      ? rawOgImg
      : `https://www.codeminerals.com${rawOgImg.startsWith('/') ? '' : '/'}${rawOgImg}`
    : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80';

  const finalTitle = blog.metaTitle && blog.metaTitle.trim()
    ? blog.metaTitle.trim()
    : `${blog.title} - Code Minerals Journal`;

  const finalDescription = blog.metaDescription && blog.metaDescription.trim()
    ? blog.metaDescription.trim()
    : blog.excerpt;

  const canonicalUrl = blog.canonicalUrl && blog.canonicalUrl.trim()
    ? blog.canonicalUrl.trim()
    : `https://www.codeminerals.com/blogs/${slug}`;

  const keywordsList = blog.keywords && blog.keywords.trim()
    ? blog.keywords.split(',').map((k) => k.trim()).filter(Boolean)
    : [blog.category, 'Code Minerals', 'Software Engineering Agency', 'Web Development'];

  return {
    title: finalTitle,
    description: finalDescription,
    keywords: keywordsList,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      type: 'article',
      url: canonicalUrl,
      siteName: 'Code Minerals',
      publishedTime: blog.publishedAt,
      modifiedTime: blog.publishedAt,
      authors: [blog.author || 'Code Minerals Team'],
      images: [
        {
          url: coverImg,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDescription,
      images: [coverImg],
    },
  };
}

export default async function SingleBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlugFromStore(slug);

  const coverImg = blog?.coverImage
    ? blog.coverImage.startsWith('http')
      ? blog.coverImage
      : `https://www.codeminerals.com${blog.coverImage.startsWith('/') ? '' : '/'}${blog.coverImage}`
    : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80';

  const articleSchema = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.metaTitle && blog.metaTitle.trim() ? blog.metaTitle.trim() : blog.title,
        description: blog.metaDescription && blog.metaDescription.trim() ? blog.metaDescription.trim() : blog.excerpt,
        keywords: blog.keywords && blog.keywords.trim() ? blog.keywords.trim() : undefined,
        image: [coverImg],
        datePublished: blog.publishedAt,
        dateModified: blog.publishedAt,
        author: {
          '@type': 'Organization',
          name: blog.author || 'Code Minerals Team',
          url: 'https://www.codeminerals.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Code Minerals',
          url: 'https://www.codeminerals.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.codeminerals.com/icon.png',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.codeminerals.com/blogs/${slug}`,
        },
      }
    : undefined;

  const breadcrumbSchema = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.codeminerals.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs',
            item: 'https://www.codeminerals.com/blogs',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: blog.title,
            item: `https://www.codeminerals.com/blogs/${slug}`,
          },
        ],
      }
    : undefined;

  let relatedBlogs: any[] = [];
  if (blog) {
    const { getBlogsFromStore } = await import('@/lib/blogStore');
    const allCategoryBlogs = await getBlogsFromStore({ category: blog.category, includeDrafts: false });
    relatedBlogs = allCategoryBlogs.filter((b) => b.slug !== slug).slice(0, 3);
  }

  return (
    <>
      {articleSchema && <StructuredData data={articleSchema} />}
      {breadcrumbSchema && <StructuredData data={breadcrumbSchema} />}
      <BlogDetailClient initialBlog={blog} initialRelatedBlogs={relatedBlogs} />
    </>
  );
}
