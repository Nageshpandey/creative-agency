import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import ThemeRegistry from '@/components/ThemeRegistry';
import StructuredData from '@/components/StructuredData';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.codeminerals.com'),
  title: {
    default: 'Code Minerals | Software Engineering, SaaS & AI Development Agency',
    template: '%s | Code Minerals',
  },
  description:
    'Code Minerals is a premier full-stack software development agency. We design and build scalable web applications, SaaS platforms, custom AI integrations, mobile apps (Android), graphic design systems, and automated digital products.',
  applicationName: 'Code Minerals',
  authors: [{ name: 'Code Minerals Guild', url: 'https://www.codeminerals.com' }],
  generator: 'Next.js',
  keywords: [
    'Code Minerals',
    'Software Development Agency',
    'Custom Software Development',
    'Web Development Agency',
    'Next.js Development',
    'React Full Stack Development',
    'SaaS Engineering',
    'AI Development & Autonomous LLMs',
    'Android App Development',
    'Graphic Design Systems',
    'Search Engine Optimization',
    'Answer Engine Optimization',
    'Generative Engine Optimization',
    'Business Automation Solutions',
  ],
  referrer: 'origin-when-cross-origin',
  creator: 'Code Minerals',
  publisher: 'Code Minerals',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com',
    siteName: 'Code Minerals',
    title: 'Code Minerals | Full-Stack Software, SaaS & AI Engineering Agency',
    description:
      'We craft high-performance digital products, Next.js web applications, SaaS platforms, AI automation systems, and graphic design collateral.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals - Software Engineering & Digital Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Minerals | Software Engineering & AI Solutions',
    description:
      'Engineered for performance: Full-stack web apps, SaaS portals, custom AI engines, and brutalist design systems.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className={plusJakartaSans.className}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
