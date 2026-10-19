import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import ThemeRegistry from '@/components/ThemeRegistry';
import StructuredData from '@/components/StructuredData';
import VisitorTracker from '@/components/VisitorTracker';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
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
    'Code Minerals is a full-stack software development agency building scalable web applications, SaaS platforms, custom AI systems, and mobile apps.',
  keywords: [
    'Code Minerals',
    'CodeMinerals',
    'Code Mineral',
    'CodeMineral',
    'codeminerals',
    'codemineral',
    'codeminerals.com',
    'codemineral.com',
    'Code Minerals Agency',
    'Code Mineral Agency',
    'Code Minerals Studio',
    'Code Mineral Studio',
    'Best IT Services in Delhi',
    'Software Development Company in Delhi',
    'Best IT Company in Delhi NCR',
    'Web Development Company in Delhi',
    'SaaS Development Agency Delhi',
    'AI Solutions Company Delhi',
    'Mobile App Development Delhi',
    'Software Engineering Agency India',
    'Full-Stack Web Applications',
  ],
  applicationName: 'Code Minerals',
  authors: [{ name: 'Code Minerals', url: 'https://www.codeminerals.com' }],
  generator: 'Next.js',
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
    types: {
      'application/rss+xml': 'https://www.codeminerals.com/feed.xml',
    },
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
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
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
        url: 'https://www.codeminerals.com/opengraph-image',
        secureUrl: 'https://www.codeminerals.com/opengraph-image',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Code Minerals - Software Engineering & Digital Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Minerals | Software Engineering & AI Solutions',
    description:
      'Engineered for performance: Full-stack web apps, SaaS portals, custom AI engines, and brutalist design systems.',
    images: ['https://www.codeminerals.com/opengraph-image'],
  },
  other: {
    'geo.region': 'IN-DL',
    'geo.placename': 'Delhi, India',
    'geo.position': '28.5901;77.3079',
    'ICBM': '28.5901, 77.3079',
    'article:published_time': '2026-08-01T00:00:00.000Z',
    'article:modified_time': '2026-10-16T00:00:00.000Z',
    'og:updated_time': '2026-10-16T00:00:00.000Z',
    'date': '2026-10-16',
    'dcterms.created': '2026-08-01',
    'dcterms.modified': '2026-10-16',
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
        <meta name="article:published_time" content="2026-08-01T00:00:00.000Z" />
        <meta name="article:modified_time" content="2026-08-26T23:00:00.000Z" />
        <meta name="og:updated_time" content="2026-08-26T23:00:00.000Z" />
        <meta name="date" content="2026-08-26" />
        <meta name="dcterms.created" content="2026-08-01" />
        <meta name="dcterms.modified" content="2026-08-26" />
      </head>
      <body className={plusJakartaSans.className}>
        <ThemeRegistry>
          <VisitorTracker />
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
