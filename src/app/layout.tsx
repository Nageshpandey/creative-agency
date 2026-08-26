import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import ThemeRegistry from '@/components/ThemeRegistry';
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
  title: 'Code Minerals | Software Development & AI Solutions',
  description: 'Code Minerals builds scalable websites, web applications, SaaS platforms, AI-powered solutions, mobile apps, business automation systems, and custom software for growing businesses.',
  keywords: [
    'Software Development Agency',
    'Custom Software Development',
    'Web Development',
    'SaaS Development',
    'AI Development',
    'AI Solutions',
    'Business Automation',
    'Mobile App Development',
    'Web Application Development',
    'Full Stack Development',
    'API Integration',
    'Digital Product Development',
    'UI/UX Design',
    'Cloud & DevOps',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}>
      <body className={plusJakartaSans.className}>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
