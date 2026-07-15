import { ServicePageLayout } from './ServicePageLayout';

const SaaSProductsPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="04"
      serviceType="saas-products"
      title="SaaS Products"
      tagline="End-to-end SaaS development including billing, multi-tenancy, analytics, and growth features — everything you need to launch and scale."
      description="Building a SaaS product requires more than code. It requires billing infrastructure, multi-tenant architecture, onboarding flows, analytics, and growth features. We've built dozens of successful SaaS products — we know what works and what leads to technical debt down the road."
      approach="We start with your business model and work backwards to the technical requirements. Subscription management, usage tracking, customer portals — all production-ready from day one. Our architecture decisions are informed by years of experience scaling SaaS companies from MVP to millions in ARR."
      technologies={[
        'Stripe',
        'Paddle',
        'Auth0',
        'Clerk',
        'Segment',
        'Amplitude',
        'Mixpanel',
        'Intercom',
        'SendGrid',
        'Resend',
        'Inngest',
        'LaunchDarkly',
      ]}
      features={[
        {
          title: 'MVP Development',
          description: 'Get to market fast with a focused product that validates your core assumptions. We build the essential features first, leaving room to iterate based on real user feedback.',
        },
        {
          title: 'Billing & Subscriptions',
          description: 'Stripe, Paddle, or custom billing integrations. Trials, upgrades, downgrades, prorations, and usage-based pricing — all the complexity handled for you.',
        },
        {
          title: 'Multi-Tenant Architecture',
          description: 'Secure data isolation between customers with efficient resource utilization. Designed for enterprise requirements while remaining cost-effective.',
        },
        {
          title: 'User Management',
          description: 'Authentication, authorization, team management, and role-based access control. SSO, OAuth, and enterprise security features when you need them.',
        },
        {
          title: 'Analytics & Metrics',
          description: 'Product analytics, revenue metrics, and customer health scoring. Dashboards that give you visibility into what matters for growth.',
        },
        {
          title: 'Growth Features',
          description: 'Referral programs, in-app messaging, feature flags, and A/B testing infrastructure. The tools you need to experiment and grow.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Business Model Validation',
          description: 'We analyze your market, pricing strategy, and competitive positioning. Understanding the business informs every technical decision we make.',
        },
        {
          step: '02',
          title: 'MVP Scoping',
          description: 'Defining the minimum viable product that proves your core value proposition. We ruthlessly prioritize features that matter for early adopters.',
        },
        {
          step: '03',
          title: 'Architecture Planning',
          description: 'Designing systems that scale from first customer to thousands. Multi-tenancy, data isolation, and infrastructure decisions made with growth in mind.',
        },
        {
          step: '04',
          title: 'Core Platform Development',
          description: 'Building the foundation: authentication, billing, core features. Weekly demos ensure we\'re aligned and you can adjust priorities as you learn.',
        },
        {
          step: '05',
          title: 'Beta Launch',
          description: 'Controlled release to early adopters with analytics in place. Real feedback informs the final push to general availability.',
        },
        {
          step: '06',
          title: 'Scale & Iterate',
          description: 'Post-launch, we continue adding features, improving performance, and supporting your growth. We\'re partners for the long haul.',
        },
      ]}
      benefits={[
        'Deep SaaS expertise from founding to scaling',
        'Production-ready billing from day one',
        'Architecture that scales without rewrites',
        'Enterprise-ready security and compliance',
        'Analytics and metrics built in, not bolted on',
        'Long-term partnership for ongoing development',
      ]}
      whyChooseHeadline="Why choose Cloud9 for SaaS products"
      whyChooseDescription="We've built SaaS products from MVP to millions in ARR. Here's the expertise we bring to your product."
      whyChooseUs={[
        {
          title: 'SaaS Veterans',
          detail: 'Deep experience building subscription businesses. We know what works and what leads to debt.',
          icon: 'rocket',
        },
        {
          title: 'Billing Ready',
          detail: 'Stripe, Paddle, usage-based pricing — production-ready billing infrastructure from day one.',
          icon: 'shield',
        },
        {
          title: 'Scale Without Rewrites',
          detail: 'Multi-tenant architecture designed for growth. From first customer to thousands.',
          icon: 'grid',
        },
        {
          title: 'Growth Built-In',
          detail: 'Analytics, feature flags, and experimentation infrastructure to drive your metrics.',
          icon: 'lightning',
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
          id: '05',
          title: 'Cloud & DevOps',
          tagline: 'Infrastructure that scales infinitely',
          href: '/services/cloud-devops',
        },
        {
          id: '06',
          title: 'AI Integration',
          tagline: 'Intelligent automation, real results',
          href: '/services/ai-integration',
        },
      ]}
      />
    </>
  );
};

export default SaaSProductsPage;
