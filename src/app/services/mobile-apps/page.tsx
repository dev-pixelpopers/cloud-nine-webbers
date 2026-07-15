import type { Metadata } from 'next';
import MobileApps from '@/views/services/MobileApps';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mobile App Development Services',
  description:
    'Professional mobile app development with React Native and Flutter. We create cross-platform iOS and Android apps with native performance, offline-first architecture, and seamless App Store optimization. From concept to launch, we deliver mobile experiences users love.',
  keywords:
    'mobile app development, React Native developers, Flutter development, iOS app development, Android app development, cross-platform mobile apps, native mobile apps, mobile app agency, app store optimization ASO, mobile UI UX design, offline-first mobile apps, mobile app company, Swift developers, Kotlin developers, Expo development',
  canonicalUrl: '/services/mobile-apps',
});

export default function MobileAppsPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'Mobile App Development',
          serviceDescription:
            'Cross-platform iOS and Android apps with native performance — React Native and Flutter development that ships faster without compromising quality.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'Mobile Apps', url: '/services/mobile-apps' },
          ],
        })}
      />
      <MobileApps />
    </>
  );
}
