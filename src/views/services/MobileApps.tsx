import { ServicePageLayout } from './ServicePageLayout';

const MobileAppsPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="02"
      serviceType="mobile-apps"
      title="Mobile Apps"
      tagline="Cross-platform iOS and Android apps with native performance — React Native and Flutter development that ships faster without compromising quality."
      description="Native performance meets cross-platform efficiency. We use React Native and Flutter to ship iOS and Android apps from a single codebase — cutting development time in half while delivering experiences users can't distinguish from native. Your app will feel right at home on every device."
      approach="We obsess over the details: gesture handling, animation curves, offline support. Your app should feel like it belongs on every device. From the initial prototype to App Store submission, we handle every aspect of mobile development with the same care we'd give our own products."
      technologies={[
        'React Native',
        'Flutter',
        'Swift',
        'Kotlin',
        'Expo',
        'Firebase',
        'Push Notifications',
        'In-App Purchases',
        'App Store Connect',
        'Google Play Console',
        'CodePush',
        'Detox Testing',
      ]}
      features={[
        {
          title: 'Cross-Platform Development',
          description: 'One codebase, two platforms. React Native and Flutter let us ship iOS and Android apps simultaneously, reducing time-to-market and development costs.',
        },
        {
          title: 'Native iOS Development',
          description: 'When platform-specific features demand it, we build in Swift. Deep integrations with iOS frameworks for apps that take full advantage of Apple\'s ecosystem.',
        },
        {
          title: 'Native Android Development',
          description: 'Kotlin-powered Android applications that follow Material Design guidelines and integrate seamlessly with Google services and Android-specific features.',
        },
        {
          title: 'Offline-First Architecture',
          description: 'Apps that work without connectivity. Data syncs seamlessly when back online, ensuring your users are never blocked by poor network conditions.',
        },
        {
          title: 'App Store Optimization',
          description: 'Strategic keyword research, compelling screenshots, and A/B tested descriptions to maximize your app\'s visibility and download rates.',
        },
        {
          title: 'Maintenance & Updates',
          description: 'Regular updates for OS compatibility, security patches, and feature additions. We keep your app running smoothly long after launch.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Product Strategy',
          description: 'We define your app\'s core value proposition, target audience, and competitive positioning. Understanding the "why" before the "how" ensures we build something users actually want.',
        },
        {
          step: '02',
          title: 'UX/UI Design',
          description: 'Platform-appropriate designs that follow iOS Human Interface Guidelines and Material Design principles. Prototypes let you experience the app before development begins.',
        },
        {
          step: '03',
          title: 'Core Development',
          description: 'Building the foundation — authentication, navigation, state management, and API integration. We establish patterns early that scale with your app\'s complexity.',
        },
        {
          step: '04',
          title: 'Feature Implementation',
          description: 'Iterative development with weekly builds. Each sprint adds functionality while maintaining the quality and performance users expect.',
        },
        {
          step: '05',
          title: 'Testing & QA',
          description: 'Device testing across real hardware, automated test suites, and beta testing programs. We catch issues before they reach your users.',
        },
        {
          step: '06',
          title: 'Launch & Growth',
          description: 'App Store submission, launch marketing support, and analytics setup. Post-launch, we iterate based on user feedback and usage data.',
        },
      ]}
      benefits={[
        'Single codebase reduces development time by 40-60%',
        'Native performance — users can\'t tell the difference',
        'Faster iterations with over-the-air updates',
        'Deep platform integration when you need it',
        'Expert App Store and Play Store navigation',
        'Long-term partnership for updates and new features',
      ]}
      whyChooseHeadline="Why choose Cloud9 for mobile apps"
      whyChooseDescription="We build apps that feel native on every platform. Cross-platform efficiency without sacrificing user experience."
      whyChooseUs={[
        {
          title: 'Cross-Platform Mastery',
          detail: 'React Native & Flutter experts. One codebase, two platforms, native performance.',
          icon: 'rocket',
        },
        {
          title: 'Pixel-Perfect UX',
          detail: 'Gesture handling, animations, and transitions that feel native on iOS and Android.',
          icon: 'heart',
        },
        {
          title: 'Offline-First',
          detail: 'Apps that work without connectivity. Data syncs seamlessly when back online.',
          icon: 'shield',
        },
        {
          title: 'App Store Experts',
          detail: 'Smooth submissions, optimized listings, and strategies that maximize downloads.',
          icon: 'star',
        },
      ]}
      relatedServices={[
        {
          id: '01',
          title: 'Web Development',
          tagline: 'Blazing fast, scalable web applications',
          href: '/services/web-development',
        },
        {
          id: '03',
          title: 'UI/UX Design',
          tagline: 'Interfaces that captivate and convert',
          href: '/services/ui-ux-design',
        },
        {
          id: '04',
          title: 'SaaS Products',
          tagline: 'From zero to launch, end-to-end',
          href: '/services/saas-products',
        },
      ]}
      />
    </>
  );
};

export default MobileAppsPage;
