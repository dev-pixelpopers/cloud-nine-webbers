import type { Metadata } from 'next';
import UIUXDesign from '@/views/services/UIUXDesign';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'UI/UX Design Services',
  description:
    'User-centered UI/UX design services that drive engagement and conversion. From user research and wireframing to visual design and design systems, we create interfaces that are intuitive, accessible, and memorable. WCAG 2.1 compliant, research-driven design.',
  keywords:
    'UI UX design services, user experience design, user interface design, UX research, wireframing prototyping, design systems, Figma designers, web design agency, mobile app design, product design, interaction design, visual design, usability testing, accessibility design WCAG, conversion-focused design',
  canonicalUrl: '/services/ui-ux-design',
});

export default function UIUXDesignPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'UI/UX Design',
          serviceDescription:
            'User-centered design that drives engagement and conversion — from research and wireframes to polished interfaces and complete design systems.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'UI/UX Design', url: '/services/ui-ux-design' },
          ],
        })}
      />
      <UIUXDesign />
    </>
  );
}
