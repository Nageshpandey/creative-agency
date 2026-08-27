import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServiceDetailClient from '@/components/views/ServiceDetailClient';
import StructuredData from '@/components/StructuredData';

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
    description: service.fullDescription || service.shortDescription,
    keywords: [service.title, service.category, 'Code Minerals', 'Software Engineering', 'Services'],
    alternates: {
      canonical: `https://www.codeminerals.com/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} - Code Minerals Services`,
      description: service.shortDescription,
      url: `https://www.codeminerals.com/services/${slug}`,
      siteName: 'Code Minerals',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} - Code Minerals`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  const serviceSchema = service
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: service.title,
            serviceType: service.category,
            description: service.fullDescription || service.shortDescription,
            provider: {
              '@type': 'Organization',
              name: 'Code Minerals',
              url: 'https://www.codeminerals.com',
            },
            areaServed: 'Worldwide',
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${service.title} Deliverables`,
              itemListElement: service.servicesIncluded.map((inc, i) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: inc,
                },
                position: i + 1,
              })),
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
                name: 'Services',
                item: 'https://www.codeminerals.com/services',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: service.title,
                item: `https://www.codeminerals.com/services/${slug}`,
              },
            ],
          },
        ],
      }
    : undefined;

  return (
    <>
      {serviceSchema && <StructuredData data={serviceSchema} />}
      <ServiceDetailClient />
    </>
  );
}
