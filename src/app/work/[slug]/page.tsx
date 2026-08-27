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
      title: 'Case Study Not Found | Code Minerals',
    };
  }

  const defaultImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80';

  return {
    title: `${project.title} | Code Minerals Case Study`,
    description: project.fullDescription || project.shortDescription,
    keywords: [project.title, project.category, 'Code Minerals', 'Software Case Study', 'Selected Work'],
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
