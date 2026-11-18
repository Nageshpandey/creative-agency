import React from 'react';
import type { Metadata } from 'next';
import ProcessPageClient from '@/components/views/ProcessPageClient';

export const metadata: Metadata = {
  title: 'Our 4-Step Agile Engineering Process • Code Minerals',
  description:
    'Explore our 4-step agile engineering process: Discovery & Scope, Interactive Figma Prototype, 2-Week Sprint Engineering, and Day-21 Handover with 95+ PageSpeed audit.',
  alternates: {
    canonical: 'https://www.codeminerals.com/process',
  },
  openGraph: {
    title: 'Our 4-Step Agile Engineering Process • Code Minerals',
    description:
      'From technical architecture to Day-21 production handover. Explore our 4-step engineering process with live staging demos and complete GitHub ownership.',
    url: 'https://www.codeminerals.com/process',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
