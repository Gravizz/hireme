import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/navbar/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';
import ScrollProgress from '@/components/ui/ScrollProgress';
import { StructuredData } from '@/components/StructuredData';

const inter = Inter({ subsets: ['latin'] });

// Site configuration
const siteConfig = {
  name: 'Gravizz',
  description: 'Full Stack Developer specializing in Modern Web Technologies, Industrial IoT, and Microservices Architecture. Building scalable future systems with React, Next.js, Python, and Go.',
  url: 'https://gravizz.dev',
  ogImage: 'https://gravizz.dev/og-image.jpg',
  links: {
    github: 'https://github.com/gravizz',
    linkedin: 'https://linkedin.com/in/gravizz',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Full Stack Developer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'Full Stack Developer',
    'Industrial IoT',
    'Microservices',
    'React',
    'Next.js',
    'TypeScript',
    'Python',
    'Go',
    'FastAPI',
    'TailwindCSS',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'MQTT',
    'Real-time Systems',
    'Thailand Developer',
  ],
  authors: [{ name: 'Gravizz', url: siteConfig.url }],
  creator: 'Gravizz',
  publisher: 'Gravizz',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'th_TH',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Full Stack Developer`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Gravizz - Full Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Full Stack Developer`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@gravizz',
  },
  icons: {
    icon: [
      { url: '/icon/favicon.ico', sizes: 'any' },
      { url: '/icon/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/icon/apple-touch-icon.png', sizes: '180x180' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/icon/safari-pinned-tab.svg',
        color: '#000000',
      },
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-US': siteConfig.url,
      'th-TH': `${siteConfig.url}/th`,
    },
  },
  verification: {
    google: 'YOUR_GOOGLE_SITE_VERIFICATION', // Replace with actual verification code
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ScrollProgress />
          <Navbar />
          {children}
          <StructuredData />
        </ThemeProvider>
      </body>
    </html>
  );
}
