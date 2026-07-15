import { ServicePageLayout } from './ServicePageLayout';

const WebDevelopmentPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="01"
      serviceType="web-development"
      title="Web Development"
      tagline="High-performance web applications built with React, Next.js, and Node.js — engineered for speed, scalability, and long-term maintainability."
      description="We build high-performance web applications that handle millions of users without breaking a sweat. Our tech stack includes React, Next.js, and Node.js — chosen for their reliability, developer experience, and long-term maintainability. Every project starts with architecture that scales."
      approach="From initial concept to production deployment, we handle the full lifecycle. Code reviews, automated testing, CI/CD pipelines — the infrastructure that enterprise teams expect. We don't just write code; we build systems that your team can maintain and extend for years to come."
      technologies={[
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'MongoDB',
        'GraphQL',
        'REST APIs',
        'Tailwind CSS',
        'Prisma',
        'Redis',
        'WebSockets',
      ]}
      features={[
        {
          title: 'Custom Web Applications',
          description: 'Bespoke solutions tailored to your unique business requirements. No templates, no compromises — just software that works exactly how you need it.',
        },
        {
          title: 'E-commerce Platforms',
          description: 'Scalable online stores with seamless checkout experiences, inventory management, and integrations with payment gateways and shipping providers.',
        },
        {
          title: 'Progressive Web Apps',
          description: 'Native-like experiences that work offline, load instantly, and can be installed on any device — bridging the gap between web and mobile.',
        },
        {
          title: 'API Development',
          description: 'RESTful and GraphQL APIs designed for performance, security, and developer experience. Well-documented endpoints your team will love.',
        },
        {
          title: 'Real-time Applications',
          description: 'Chat systems, live dashboards, collaborative tools — applications where data flows instantly using WebSocket technology.',
        },
        {
          title: 'CMS Integration',
          description: 'Headless CMS solutions that give your content team control while maintaining the performance and flexibility developers need.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Discovery & Planning',
          description: 'We start by understanding your business goals, target users, and technical requirements. This phase includes stakeholder interviews, competitive analysis, and technical feasibility assessment.',
        },
        {
          step: '02',
          title: 'Architecture Design',
          description: 'We design a scalable architecture that considers your current needs and future growth. Database schemas, API structures, and deployment strategies are all mapped out before coding begins.',
        },
        {
          step: '03',
          title: 'Iterative Development',
          description: 'Using agile methodologies, we build in sprints with regular demos and feedback sessions. You see progress weekly and can adjust priorities as your understanding evolves.',
        },
        {
          step: '04',
          title: 'Quality Assurance',
          description: 'Comprehensive testing including unit tests, integration tests, and end-to-end testing. We catch bugs before your users do, ensuring a polished launch.',
        },
        {
          step: '05',
          title: 'Deployment & Launch',
          description: 'We handle the deployment process, setting up CI/CD pipelines, monitoring, and alerting. Your application goes live with confidence.',
        },
        {
          step: '06',
          title: 'Ongoing Support',
          description: 'Post-launch, we provide maintenance, updates, and feature additions. We\'re your long-term technology partner, not just a one-time vendor.',
        },
      ]}
      benefits={[
        'Senior engineers with 8+ years of experience on every project',
        'Clean, well-documented code that your team can maintain',
        'Performance-first approach — fast sites convert better',
        'SEO-optimized from the ground up',
        'Accessibility compliance (WCAG 2.1)',
        'Scalable architecture that grows with your business',
      ]}
      whyChooseHeadline="Why choose Cloud9 for web development"
      whyChooseDescription="We build web applications that perform, scale, and convert. Here's what makes our approach different from typical agencies."
      whyChooseUs={[
        {
          title: 'Performance First',
          detail: 'Sub-second load times, optimized bundles, and Core Web Vitals that Google loves. Fast sites convert better.',
          icon: 'lightning',
        },
        {
          title: 'Clean Architecture',
          detail: 'Maintainable, well-documented code following industry best practices. Your team can extend it for years.',
          icon: 'code',
        },
        {
          title: 'SEO Built-In',
          detail: 'Server-side rendering, semantic HTML, and structured data. Your site ranks from day one.',
          icon: 'star',
        },
        {
          title: 'Scales Infinitely',
          detail: 'From hundreds to millions of users. We architect for the future, not just launch day.',
          icon: 'grid',
        },
      ]}
      relatedServices={[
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
        {
          id: '05',
          title: 'Cloud & DevOps',
          tagline: 'Infrastructure that scales infinitely',
          href: '/services/cloud-devops',
        },
      ]}
      />
    </>
  );
};

export default WebDevelopmentPage;
