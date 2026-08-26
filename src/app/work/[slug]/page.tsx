import type { Metadata } from 'next';
import { workData } from '@/data/workData';
import WorkDetailClient from '@/components/views/WorkDetailClient';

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

  return {
    title: `${project.title} | Code Minerals Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `https://www.codeminerals.com/work/${slug}`,
    },
    openGraph: {
      title: `${project.title} - Code Minerals Case Study`,
      description: project.shortDescription,
    },
  };
}

export default function CaseStudyDetailPage() {
  return <WorkDetailClient />;
}
