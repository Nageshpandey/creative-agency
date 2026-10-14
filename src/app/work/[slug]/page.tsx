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

  return {
    title: {
      absolute: fittedTitle,
    },
    description: desc,
    alternates: {
      canonical: `https://www.codeminerals.com/work/${slug}`,
    },
    openGraph: {
      title: `${project.title} - Code Minerals Case Study`,
      description: project.shortDescription,
      url: `https://www.codeminerals.com/work/${slug}`,
      siteName: 'Code Minerals',
      images: [
        {
          url: defaultImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} - Case Study`,
      description: project.shortDescription,
      images: [defaultImage],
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
            '@type': 'CreativeWork',
            name: project.title,
            genre: project.category,
            description: project.fullDescription || project.shortDescription,
            author: {
              '@type': 'Organization',
              name: 'Code Minerals',
              url: 'https://www.codeminerals.com',
            },
            image: defaultImage,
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
