import type { Metadata } from 'next';
import WebDevelopment from '@/views/services/WebDevelopment';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Web Development Services',
  description:
    'Expert web development services using React, Next.js, and Node.js. We build high-performance, scalable web applications, e-commerce platforms, progressive web apps, and custom APIs. Enterprise-grade solutions with clean architecture and SEO optimization built-in.',
  keywords:
    'web development services, React development company, Next.js developers, Node.js development, custom web applications, e-commerce development, progressive web apps PWA, API development, GraphQL, TypeScript developers, full-stack development, enterprise web development, scalable web solutions, headless CMS, web application development company',
  canonicalUrl: '/services/web-development',
});

export default function WebDevelopmentPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'Web Development',
          serviceDescription:
            'High-performance web applications built with React, Next.js, and Node.js — engineered for speed, scalability, and long-term maintainability.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'Web Development', url: '/services/web-development' },
          ],
        })}
      />
      <WebDevelopment />
    </>
  );
}
