import type { Metadata } from 'next';
import TermsPageClient from '@/components/views/TermsPageClient';

export const metadata: Metadata = {
  title: 'Terms of Service | Code Minerals',
  description: 'Code Minerals Terms of Service regarding engineering agreements, IP ownership, and project scope.',
  alternates: {
    canonical: 'https://www.codeminerals.com/terms',
  },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
