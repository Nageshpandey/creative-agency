import type { Metadata } from 'next';
import ContactPageClient from '@/components/views/ContactPageClient';

export const metadata: Metadata = {
  title: 'Start a Project & Contact Studio | Code Minerals',
  description:
    'Have an idea? Get in touch with Code Minerals for software engineering, SaaS platforms, AI integrations, mobile apps, and graphic design collateral.',
  alternates: {
    canonical: 'https://www.codeminerals.com/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/contact',
    siteName: 'Code Minerals',
    title: 'Start a Project & Contact Studio | Code Minerals',
    description:
      'Turn your technical vision into a production-ready application. Contact Code Minerals for web development, SaaS platforms, custom AI pipelines, and mobile apps.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Contact Code Minerals Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Start a Project & Contact Studio | Code Minerals',
    description: 'Get in touch with Code Minerals for custom software development & AI integrations.',
    images: ['https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
