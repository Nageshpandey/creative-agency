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

  const desc =
    service.shortDescription.length >= 120 && service.shortDescription.length <= 160
      ? service.shortDescription
      : service.shortDescription.length > 160
      ? service.shortDescription.slice(0, 155) + '...'
      : `${service.shortDescription} Learn more about architecture, tech stack, and delivery from Code Minerals.`.slice(0, 155);

  return {
    title: `${service.title} Architecture & Delivery`,
    description: desc,
    alternates: {
      canonical: `https://www.codeminerals.com/services/${slug}`,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      title: `${service.title} - Code Minerals Services`,
      description: desc,
      url: `https://www.codeminerals.com/services/${slug}`,
      siteName: 'Code Minerals',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
          secureUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} - Code Minerals`,
      description: desc,
      images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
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
            areaServed: {
              '@type': 'AdministrativeArea',
              name: 'Worldwide',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${service.title} Deliverables`,
              itemListElement: service.servicesIncluded.map((inc) => ({
                '@type': 'Service',
                name: inc,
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
