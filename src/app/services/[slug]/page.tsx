import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServiceDetailClient from '@/components/views/ServiceDetailClient';
import StructuredData from '@/components/StructuredData';

const ACRONYMS = new Set(['AI', 'SEO', 'UI/UX', 'UI', 'UX', 'UED', 'SAAS', 'MVP', 'API']);

function formatServiceTitle(raw: string): string {
  return raw
    .split(' ')
    .map((word) => {
      const clean = word.replace(/[()]/g, '').toUpperCase();
      if (ACRONYMS.has(clean)) {
        return word.startsWith('(') ? `(${clean === 'SAAS' ? 'SaaS' : clean})` : clean === 'SAAS' ? 'SaaS' : clean;
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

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

  const readableTitle = formatServiceTitle(service.title);
  const seoTitle = readableTitle.length > 42 ? readableTitle : `${readableTitle} Services`;
  const rawDesc = `${service.typicalTimeline} • ${service.shortDescription}`;
  const desc =
    rawDesc.length <= 158
      ? rawDesc
      : `${rawDesc.slice(0, 155).trimEnd()}...`;

  return {
    title: seoTitle,
    description: desc,
    alternates: {
      canonical: `https://www.codeminerals.com/services/${slug}`,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      title: `${readableTitle} | Code Minerals`,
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
          alt: readableTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${readableTitle} | Code Minerals`,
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
