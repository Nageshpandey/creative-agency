import type { Metadata } from 'next';
import ContactPageClient from '@/components/views/ContactPageClient';

export const metadata: Metadata = {
  title: 'Start a Project & Contact Studio | Code Minerals',
  description:
    'Have an idea? Get in touch with Code Minerals for software engineering, SaaS platforms, AI integrations, mobile apps, and graphic design collateral.',
  alternates: {
    canonical: 'https://www.codeminerals.com/contact',
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
