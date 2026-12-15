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

  function getOptimizedOgImage(rawUrl: string | undefined, currentSlug: string) {
    const dynamicOgUrl = `https://www.codeminerals.com/blogs/${currentSlug}/opengraph-image`;

    if (!rawUrl || !rawUrl.trim()) {
      return {
        url: dynamicOgUrl,
        secureUrl: dynamicOgUrl,
        width: 1200,
        height: 630,
        type: 'image/png',
      };
    }

    let formatted = rawUrl.trim();
    if (!formatted.startsWith('http')) {
      formatted = `https://www.codeminerals.com${formatted.startsWith('/') ? '' : '/'}${formatted}`;
    }

    // Optimize Unsplash images for WhatsApp scraper (<300KB, guaranteed JPEG, exact 1200x630)
    if (formatted.includes('images.unsplash.com')) {
      try {
        const u = new URL(formatted);
        u.searchParams.set('fm', 'jpg');
        u.searchParams.delete('auto');
        u.searchParams.set('fit', 'crop');
        u.searchParams.set('w', '1200');
        u.searchParams.set('h', '630');
        u.searchParams.set('q', '75');
        formatted = u.toString();
      } catch {
        // preserve formatted if URL parse fails
      }
      return {
        url: formatted,
        secureUrl: formatted,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
      };
    }

    const isPng = formatted.toLowerCase().endsWith('.png');
    return {
      url: formatted,
      secureUrl: formatted,
      width: 1200,
      height: 630,
      type: isPng ? 'image/png' : 'image/jpeg',
    };
  }

  const RANGE = { min: 50, max: 60 };
  const SITE_NAME = 'Code Minerals';
  const distance = (len: number) => Math.max(RANGE.min - len, len - RANGE.max, 0);

  const rawCandidate = blog.metaTitle && blog.metaTitle.trim() ? blog.metaTitle.trim() : blog.title.trim();
  const candidates = [
    rawCandidate,
    blog.title.trim(),
    rawCandidate.length > 42 ? rawCandidate.slice(0, 42).trim() : rawCandidate,
  ];

  const fittedTitle = candidates
    .flatMap((t) => [`${t} | ${SITE_NAME}`, t])
    .reduce((best, t) => (distance(t.length) < distance(best.length) ? t : best));

  let finalDescription = blog.metaDescription && blog.metaDescription.trim()
    ? blog.metaDescription.trim()
    : blog.excerpt || '';

  if (finalDescription.length > 160) {
    finalDescription = finalDescription.slice(0, 155) + '...';
  } else if (finalDescription.length < 120 && finalDescription.length > 0) {
    finalDescription = `${finalDescription} Read technical insights, architecture patterns, and engineering guides from Code Minerals.`.slice(0, 155);
  }

  const rawOgImg = blog.ogImage && blog.ogImage.trim() ? blog.ogImage.trim() : blog.coverImage;
  const primaryOg = getOptimizedOgImage(rawOgImg, slug);
  const dynamicFallbackUrl = `https://www.codeminerals.com/blogs/${slug}/opengraph-image`;
  const isPrimaryDynamic = primaryOg.url.includes('/opengraph-image');

  const ogImages = isPrimaryDynamic
    ? [{ ...primaryOg, alt: fittedTitle }]
    : [
        { ...primaryOg, alt: fittedTitle },
        {
          url: dynamicFallbackUrl,
          secureUrl: dynamicFallbackUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: fittedTitle,
        },
      ];

  const canonicalUrl = blog.canonicalUrl && blog.canonicalUrl.trim()
    ? blog.canonicalUrl.trim()
    : `https://www.codeminerals.com/blogs/${slug}`;

  const keywordsList = blog.keywords && blog.keywords.trim()
    ? blog.keywords.split(',').map((k) => k.trim()).filter(Boolean)
    : [blog.category, 'Code Minerals', 'Software Engineering Agency', 'Web Development'];

  return {
    title: {
      absolute: fittedTitle,
    },
    description: finalDescription,
    keywords: keywordsList,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fittedTitle,
      description: finalDescription,
      type: 'article',
      url: canonicalUrl,
      siteName: 'Code Minerals',
      publishedTime: blog.publishedAt,
      modifiedTime: blog.publishedAt,
      authors: [blog.author || 'Code Minerals Team'],
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: fittedTitle,
      description: finalDescription,
      images: [primaryOg.url],
    },
  };
}

function extractFaqItemsFromHtml(html: string): Array<{ question: string; answer: string }> {
  const stripTags = (s: string) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const matches = Array.from(html.matchAll(/<h[23][^>]*>(.*?\?)<\/h[23]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi));
  return matches
    .map((m) => ({ question: stripTags(m[1]), answer: stripTags(m[2]) }))
    .filter((item) => item.question.length >= 10 && item.answer.length >= 25)
    .slice(0, 5);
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

  const isOrgAuthor = !blog?.author || /team|code\s*minerals/i.test(blog.author);
  const articleWordCount = blog?.content
    ? blog.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length
    : undefined;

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
        wordCount: articleWordCount,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': 'https://www.codeminerals.com/#website',
        },
        author: isOrgAuthor
          ? {
              '@type': 'Organization',
              name: blog.author || 'Code Minerals Team',
              url: 'https://www.codeminerals.com',
            }
          : {
              '@type': 'Person',
              name: blog.author,
              url: 'https://www.codeminerals.com/about',
              worksFor: {
                '@type': 'Organization',
                name: 'Code Minerals',
                url: 'https://www.codeminerals.com',
              },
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

  const extractedFaqs = blog?.content ? extractFaqItemsFromHtml(blog.content) : [];
  const faqSchema =
    extractedFaqs.length >= 2
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: extractedFaqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }
      : undefined;

  return (
    <>
      {articleSchema && <StructuredData data={articleSchema} />}
      {breadcrumbSchema && <StructuredData data={breadcrumbSchema} />}
      {faqSchema && <StructuredData data={faqSchema} />}
      <BlogDetailClient initialBlog={blog} initialRelatedBlogs={relatedBlogs} />
    </>
  );
}
