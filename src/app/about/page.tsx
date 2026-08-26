import type { Metadata } from 'next';
import AboutPageClient from '@/components/views/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Code Minerals | Engineering Guild & Design Studio',
  description:
    'Learn about Code Minerals - a full-stack software development guild bridging bold design aesthetics with ultra-scalable engineering.',
  alternates: {
    canonical: 'https://www.codeminerals.com/about',
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
