import type { Metadata } from 'next';
import SaaSProducts from '@/views/services/SaaSProducts';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'SaaS Product Development Services',
  description:
    "End-to-end SaaS product development including MVP development, billing integration with Stripe, multi-tenant architecture, user management, analytics, and growth features. We've built SaaS products from zero to millions in ARR. Production-ready from day one.",
  keywords:
    'SaaS development company, SaaS product development, MVP development, Stripe integration, subscription billing, multi-tenant architecture, SaaS startup development, product development agency, billing system development, user authentication, SaaS analytics, feature flags, SaaS growth features, startup software development',
  canonicalUrl: '/services/saas-products',
});

export default function SaaSProductsPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'SaaS Product Development',
          serviceDescription:
            'End-to-end SaaS development including billing, multi-tenancy, analytics, and growth features — everything you need to launch and scale.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'SaaS Products', url: '/services/saas-products' },
          ],
        })}
      />
      <SaaSProducts />
    </>
  );
}
