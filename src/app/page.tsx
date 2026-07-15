import type { Metadata } from 'next';
import Index from '@/views/Index';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Software Development Agency',
  description:
    'Cloud9Webbers is a premier software development agency specializing in custom web development, mobile app development, UI/UX design, SaaS products, cloud & DevOps solutions, and AI integration. We build scalable, high-performance digital solutions that drive business growth.',
  keywords:
    'software development agency, web development company, mobile app development, React development, Node.js developers, UI UX design agency, SaaS development, cloud solutions, DevOps services, AI integration, custom software development, digital transformation, web applications, cross-platform mobile apps, enterprise software solutions',
  canonicalUrl: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Cloud9Webbers - Software Development Agency',
            description: 'Premier software development agency specializing in web, mobile, and cloud solutions.',
            url: SITE_URL,
            mainEntity: {
              '@type': 'Organization',
              name: 'Cloud9Webbers',
            },
          },
        ]}
      />
      <Index />
    </>
  );
}
