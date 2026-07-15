import type { Metadata } from 'next';
import PrivacyPolicy from '@/views/PrivacyPolicy';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'Cloud9Webbers Privacy Policy - Learn how we collect, use, and protect your personal information. We are committed to maintaining the privacy and security of your data in compliance with GDPR and other privacy regulations.',
  keywords:
    'privacy policy, data protection, GDPR compliance, personal data, cookie policy, data security, privacy rights',
  canonicalUrl: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
