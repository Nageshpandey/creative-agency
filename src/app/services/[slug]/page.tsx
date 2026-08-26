import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServiceDetailClient from '@/components/views/ServiceDetailClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found | Code Minerals',
    };
  }

  return {
    title: `${service.title} | Code Minerals Services`,
    description: service.shortDescription,
    alternates: {
      canonical: `https://www.codeminerals.com/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} - Code Minerals`,
      description: service.shortDescription,
    },
  };
}

export default function ServiceDetailPage() {
  return <ServiceDetailClient />;
}
