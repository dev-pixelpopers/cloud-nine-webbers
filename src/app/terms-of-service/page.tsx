import type { Metadata } from 'next';
import TermsOfService from '@/views/TermsOfService';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service',
  description:
    'Cloud9Webbers Terms of Service - Read our terms and conditions governing the use of our software development services, including payment terms, intellectual property, and service deliverables.',
  keywords:
    'terms of service, terms and conditions, service agreement, legal terms, software development terms, client agreement',
  canonicalUrl: '/terms-of-service',
});

export default function TermsOfServicePage() {
  return <TermsOfService />;
}
