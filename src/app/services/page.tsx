import type { Metadata } from 'next';
import ServicesPageClient from '@/components/views/ServicesPageClient';

export const metadata: Metadata = {
  title: 'Our 10 Core Services | Code Minerals',
  description:
    'Explore our complete suite of 10 digital capabilities: Web Development, SaaS Engineering, AI Integration, Android Mobile Apps, Graphic Design Systems, and Growth SEO.',
  alternates: {
    canonical: 'https://www.codeminerals.com/services',
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
