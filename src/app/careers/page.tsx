import type { Metadata } from 'next';
import Careers from '@/views/Careers';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Careers - Join Our Team',
  description:
    "Join Cloud9Webbers and build the future of software. We're a remote-first team looking for passionate developers, designers, and product managers. Enjoy unlimited PTO, health benefits, learning budget, and work with cutting-edge technologies.",
  keywords:
    'software developer jobs, remote developer jobs, React developer jobs, UI UX designer jobs, DevOps engineer jobs, tech jobs remote, software engineering careers, startup jobs, developer careers, remote first company, tech company careers, full stack developer jobs',
  canonicalUrl: '/careers',
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'JobPosting',
            hiringOrganization: {
              '@type': 'Organization',
              name: 'Cloud9Webbers',
              sameAs: SITE_URL,
            },
            jobLocation: {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'Remote',
              },
            },
            employmentType: 'FULL_TIME',
            jobLocationType: 'TELECOMMUTE',
          },
        ]}
      />
      <Careers />
    </>
  );
}
