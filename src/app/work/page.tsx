import type { Metadata } from 'next';
import WorkPageClient from '@/components/views/WorkPageClient';

export const metadata: Metadata = {
  title: 'Selected Work & Case Studies | Code Minerals',
  description:
    'Explore selected case studies and engineering projects: SaaS platforms, AI document intelligence engines, Android apps, and high-concurrency web portals.',
  alternates: {
    canonical: 'https://www.codeminerals.com/work',
  },
};

export default function WorkPage() {
  return <WorkPageClient />;
}
