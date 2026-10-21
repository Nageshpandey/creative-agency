import type { Metadata } from 'next';
import { workData } from '@/data/workData';
import WorkDetailClient from '@/components/views/WorkDetailClient';
import StructuredData from '@/components/StructuredData';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = workData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Case Study Not Found',
    };
  }

  const defaultImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80';

  const RANGE = { min: 50, max: 60 };
  const SITE_NAME = 'Code Minerals';
  const distance = (len: number) => Math.max(RANGE.min - len, len - RANGE.max, 0);

  const rawTitle = project.title.trim();
  const candidates = [
    `${project.category} Architectural Case Study`,
    rawTitle.length > 40 ? rawTitle.slice(0, 40).trim() : rawTitle,
    rawTitle,
  ];

  const fittedTitle = candidates
    .flatMap((t) => [`${t} | ${SITE_NAME}`, t])
    .reduce((best, t) => (distance(t.length) < distance(best.length) ? t : best));

  const desc =
    project.shortDescription.length >= 120 && project.shortDescription.length <= 160
      ? project.shortDescription
      : project.shortDescription.length > 160
      ? project.shortDescription.slice(0, 155) + '...'
      : `${project.shortDescription} Discover architectural decisions, stack, and metrics by Code Minerals.`.slice(0, 155);

    const dynamicOgUrl = `https://www.codeminerals.com/work/${slug}/opengraph-image`;

    return {
      title: {
        absolute: fittedTitle,
      },
      description: desc,
      alternates: {
        canonical: `https://www.codeminerals.com/work/${slug}`,
      },
      openGraph: {
        type: 'article',
        locale: 'en_US',
        url: `https://www.codeminerals.com/work/${slug}`,
        siteName: 'Code Minerals',
        title: fittedTitle,
        description: desc,
        images: [
          {
            url: dynamicOgUrl,
            secureUrl: dynamicOgUrl,
            width: 1200,
            height: 630,
            type: 'image/png',
            alt: project.title,
          },
          {
            url: defaultImage,
            secureUrl: defaultImage,
            width: 1200,
            height: 630,
            type: 'image/jpeg',
            alt: project.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: fittedTitle,
        description: desc,
        images: [dynamicOgUrl],
      },
    };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = workData.find((p) => p.slug === slug);

  const defaultImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80';

  const workSchema = project
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TechArticle',
            '@id': `https://www.codeminerals.com/work/${slug}#article`,
            headline: `${project.title} - Architectural Case Study`,
            description: project.fullDescription || project.shortDescription,
            genre: project.category,
            image: defaultImage,
            inLanguage: 'en-US',
            url: `https://www.codeminerals.com/work/${slug}`,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://www.codeminerals.com/work/${slug}`,
            },
            author: {
              '@type': 'Organization',
              name: 'Code Minerals',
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
            about: {
              '@type': 'SoftwareApplication',
              name: project.title,
              applicationCategory: project.category === 'Mobile App' ? 'MobileApplication' : 'BusinessApplication',
              operatingSystem: project.category === 'Mobile App' ? 'Android, iOS' : 'Web, Cloud',
            },
          },
          {
            '@type': 'SoftwareApplication',
            '@id': `https://www.codeminerals.com/work/${slug}#software`,
            name: project.title,
            applicationCategory: project.category === 'Mobile App' ? 'MobileApplication' : 'BusinessApplication',
            operatingSystem: project.category === 'Mobile App' ? 'Android, iOS' : 'Web Browser, Cloud',
            description: project.shortDescription,
            image: defaultImage,
            author: {
              '@type': 'Organization',
              name: 'Code Minerals',
              url: 'https://www.codeminerals.com',
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
          },
          {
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
                name: 'Work',
                item: 'https://www.codeminerals.com/work',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: project.title,
                item: `https://www.codeminerals.com/work/${slug}`,
              },
            ],
          },
        ],
      }
    : undefined;

  return (
    <>
      {workSchema && <StructuredData data={workSchema} />}
      <WorkDetailClient />
    </>
  );
}
