import { ServicePageLayout } from './ServicePageLayout';

const UIUXDesignPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="03"
      serviceType="ui-ux-design"
      title="UI/UX Design"
      tagline="User-centered design that drives engagement and conversion — from research and wireframes to polished interfaces and complete design systems."
      description="Design is more than aesthetics — it's how users feel when they interact with your product. We create interfaces that are intuitive, accessible, and memorable. Every interaction is considered, every transition is intentional. Good design doesn't just look beautiful; it solves problems."
      approach="User research informs every decision. We prototype rapidly, test with real users, and iterate until the experience is seamless. Design systems ensure consistency at scale, making it easy for your team to extend the product while maintaining visual and experiential coherence."
      technologies={[
        'Figma',
        'Framer',
        'Adobe XD',
        'Sketch',
        'Principle',
        'Lottie',
        'Maze',
        'Hotjar',
        'UserTesting',
        'Storybook',
        'Zeroheight',
        'Abstract',
      ]}
      features={[
        {
          title: 'User Research & Discovery',
          description: 'Interviews, surveys, and analytics review to understand your users\' needs, pain points, and behaviors. Data-driven insights that shape design decisions.',
        },
        {
          title: 'Information Architecture',
          description: 'Logical content organization and navigation structures that help users find what they need quickly. Sitemaps and user flows that prevent confusion.',
        },
        {
          title: 'Wireframing & Prototyping',
          description: 'Low and high-fidelity prototypes that let you experience the product before development. Interactive mockups for stakeholder alignment and user testing.',
        },
        {
          title: 'Visual Design',
          description: 'Stunning interfaces that align with your brand while following platform conventions. Typography, color, iconography, and imagery crafted with intention.',
        },
        {
          title: 'Design Systems',
          description: 'Comprehensive component libraries with documented patterns and guidelines. Consistent experiences across products, faster development, and easier maintenance.',
        },
        {
          title: 'Usability Testing',
          description: 'Real users testing real prototypes. We identify friction points, validate assumptions, and iterate until the experience feels effortless.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Research & Discovery',
          description: 'We immerse ourselves in your business, users, and competitive landscape. Stakeholder interviews, user research, and analytics review form the foundation of informed design.',
        },
        {
          step: '02',
          title: 'Strategy & Planning',
          description: 'Defining user personas, journey maps, and success metrics. We establish design principles that guide decisions and ensure alignment with business goals.',
        },
        {
          step: '03',
          title: 'Information Architecture',
          description: 'Structuring content and functionality in ways that make sense to users. Navigation patterns, content hierarchy, and user flows designed for clarity.',
        },
        {
          step: '04',
          title: 'Wireframing',
          description: 'Low-fidelity layouts that focus on structure and functionality before visual design. Quick iterations let us explore options efficiently.',
        },
        {
          step: '05',
          title: 'Visual Design',
          description: 'High-fidelity designs that bring the product to life. Every pixel considered, every interaction meaningful. Prototypes that feel like the real thing.',
        },
        {
          step: '06',
          title: 'Handoff & Support',
          description: 'Design specifications, asset libraries, and documentation for seamless development handoff. We support developers throughout implementation.',
        },
      ]}
      benefits={[
        'Research-backed design decisions, not guesswork',
        'Conversion-focused interfaces that drive business results',
        'Accessibility-first approach (WCAG 2.1 compliance)',
        'Scalable design systems for long-term consistency',
        'Seamless collaboration between design and development',
        'Iterative process with regular client feedback',
      ]}
      whyChooseHeadline="Why choose Cloud9 for UI/UX design"
      whyChooseDescription="Design that converts. We create interfaces backed by research, not just aesthetics."
      whyChooseUs={[
        {
          title: 'Research-Driven',
          detail: 'User research and data inform every design decision. No guesswork, just validated solutions.',
          icon: 'star',
        },
        {
          title: 'Conversion Focused',
          detail: 'Interfaces designed to drive business results. Beautiful design that actually performs.',
          icon: 'lightning',
        },
        {
          title: 'Design Systems',
          detail: 'Scalable component libraries that ensure consistency and speed up future development.',
          icon: 'grid',
        },
        {
          title: 'Accessible by Default',
          detail: 'WCAG 2.1 compliant designs that work for everyone. Inclusive design from the start.',
          icon: 'heart',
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
          id: '02',
          title: 'Mobile Apps',
          tagline: 'Native experiences, cross-platform reach',
          href: '/services/mobile-apps',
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

export default UIUXDesignPage;
