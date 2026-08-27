import type { Metadata } from 'next';
import ServicesPageClient from '@/components/views/ServicesPageClient';

export const metadata: Metadata = {
  title: 'Engineering & Design Services | Web, SaaS, AI & Mobile | Code Minerals',
  description:
    'Explore Code Minerals 10 core engineering services: Next.js Web Apps, Multi-Tenant SaaS, AI Integrations, Android/iOS Mobile Apps, Graphic Design, and Technical GEO/SEO.',
  alternates: {
    canonical: 'https://www.codeminerals.com/services',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/services',
    siteName: 'Code Minerals',
    title: 'Software & Design Engineering Capabilities | Code Minerals',
    description:
      'From custom Next.js web applications to SaaS platforms, AI automation pipelines, native Android apps, and growth SEO strategies.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals 10 Core Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our 10 Core Engineering Services | Code Minerals',
    description: 'Explore our complete suite of 10 software engineering and graphic design capabilities.',
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
