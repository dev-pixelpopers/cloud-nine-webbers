import type { Metadata, Viewport } from 'next';
import { Providers } from '@/components/Providers';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, organizationSchema, websiteSchema, localBusinessSchema } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  ...buildMetadata({ canonicalUrl: '/' }),
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/assets/logo-icon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/assets/logo-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Cloud9Webbers',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#00C9B1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd schemas={[organizationSchema, websiteSchema, localBusinessSchema]} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
