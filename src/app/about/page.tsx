import type { Metadata } from 'next';
import AboutPageClient from '@/components/views/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Code Minerals | Software Development & Design Studio',
  description:
    'Learn about Code Minerals - a full-stack software development team bridging bold design aesthetics with ultra-scalable engineering.',
  alternates: {
    canonical: 'https://www.codeminerals.com/about',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/about',
    siteName: 'Code Minerals',
    title: 'About Code Minerals | Software Engineering & Design Studio',
    description:
      'Bridging bold design aesthetics with ultra-scalable software engineering. Discover our agency culture, core values, and technology stack.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'About Code Minerals Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Code Minerals | Software Engineering & Design Studio',
    description: 'Bridging bold design aesthetics with ultra-scalable software engineering.',
    images: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
