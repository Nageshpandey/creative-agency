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
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.codeminerals.com'),
  title: {
    default: 'Code Minerals | Next.js 16 Performance, SaaS MVP & Custom AI Agency',
    template: '%s | Code Minerals',
  },
  description:
    'We fix slow Next.js apps (guaranteed 95+ PageSpeed in 48h), build production-ready SaaS MVPs in 3 weeks (fixed price), and engineer custom enterprise AI automation workflows.',
  keywords: [
    'Code Minerals',
    'Next.js Performance Optimization',
    'SaaS MVP Development Agency',
    'Core Web Vitals Speed Sprint',
    'Custom AI Chatbot Integration',
    'Enterprise AI Workflow Automation',
    'Next.js 16 App Router Developers',
    'Cross-Platform Capacitor Mobile Apps',
    'Full-Stack Software Engineering Studio',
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.GOOGLE_SITE_VERIFICATION,
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
      ? { other: { 'msvalidate.01': (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION)! } }
      : {}),
  },
  other: {
    'geo.region': 'IN-DL',
    'geo.placename': 'Delhi, India',
    'geo.position': '28.5901;77.3079',
    'ICBM': '28.5901, 77.3079',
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
        <ThemeRegistry>
          <VisitorTracker />
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
