import type { Metadata } from 'next';
import SolutionsPageClient from '@/components/views/SolutionsPageClient';

export const metadata: Metadata = {
  title: 'Digital Architectural Solutions | Code Minerals',
  description:
    'Custom workflow engines, real-time data sync, AI automation platforms, enterprise security controls, and high-speed web architecture.',
  alternates: {
    canonical: 'https://www.codeminerals.com/solutions',
  },
};

export default function SolutionsPage() {
  return <SolutionsPageClient />;
}
