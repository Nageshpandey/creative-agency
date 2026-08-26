import type { Metadata } from 'next';
import PrivacyPageClient from '@/components/views/PrivacyPageClient';

export const metadata: Metadata = {
  title: 'Privacy Policy | Code Minerals',
  description: 'Code Minerals Privacy Policy regarding data protection, analytics, and confidentiality.',
  alternates: {
    canonical: 'https://www.codeminerals.com/privacy',
  },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
