import type { Metadata } from 'next';
import WorkPageClient from '@/components/views/WorkPageClient';

export const metadata: Metadata = {
  title: 'Selected Software Projects & Case Studies',
  description:
    'Explore selected case studies and engineering projects: SaaS platforms, AI document intelligence engines, Android apps, and high-concurrency web portals.',
  alternates: {
    canonical: 'https://www.codeminerals.com/work',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/work',
    siteName: 'Code Minerals',
    title: 'Selected Work & Case Studies | Code Minerals',
    description:
      'High-impact software engineering case studies: Next.js portals, SaaS subscription engines, AI workflows, and Android mobile applications.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals Case Studies & Selected Work',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selected Work & Case Studies | Code Minerals',
    description: 'High-impact software engineering case studies and portfolio.',
    images: ['https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

import StructuredData from '@/components/StructuredData';
import { workData } from '@/data/workData';

export default function WorkPage() {
  const workCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.codeminerals.com/work/#collection',
    name: 'Code Minerals Selected Work & Architectural Case Studies',
    description:
      'Explore selected case studies and engineering projects: SaaS platforms, AI document intelligence engines, Android apps, and high-concurrency web portals.',
    url: 'https://www.codeminerals.com/work',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: workData.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://www.codeminerals.com/work/${project.slug}`,
        name: project.title,
        description: project.shortDescription,
      })),
    },
  };

  return (
    <>
      <StructuredData data={workCollectionSchema} />
      <WorkPageClient />
    </>
  );
}
