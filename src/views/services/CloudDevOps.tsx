import { ServicePageLayout } from './ServicePageLayout';

const CloudDevOpsPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="05"
      serviceType="cloud-devops"
      title="Cloud & DevOps"
      tagline="Enterprise-grade cloud infrastructure on AWS, Azure, and GCP — auto-scaling, cost-optimized, and built with infrastructure as code."
      description="Your infrastructure should be invisible to your users — fast, reliable, and always available. We architect cloud solutions on AWS, Azure, and Google Cloud that auto-scale with demand and cost-optimize during quiet periods. No more 3 AM wake-up calls or unexplained outages."
      approach="Infrastructure as code means your environment is reproducible, auditable, and version-controlled. Kubernetes for orchestration, Terraform for provisioning, monitoring for peace of mind. We build the foundation that lets your development team move fast without breaking things."
      technologies={[
        'AWS',
        'Azure',
        'Google Cloud',
        'Kubernetes',
        'Docker',
        'Terraform',
        'Pulumi',
        'GitHub Actions',
        'GitLab CI',
        'Datadog',
        'Prometheus',
        'Grafana',
      ]}
      features={[
        {
          title: 'Cloud Architecture',
          description: 'Scalable, secure, and cost-effective infrastructure design. We choose the right services for your workload and optimize for both performance and cost.',
        },
        {
          title: 'Container Orchestration',
          description: 'Kubernetes deployments that handle your scaling needs automatically. Pod management, service mesh, and ingress configuration done right.',
        },
        {
          title: 'Infrastructure as Code',
          description: 'Terraform and Pulumi configurations that make your infrastructure reproducible and version-controlled. No more snowflake servers.',
        },
        {
          title: 'CI/CD Pipelines',
          description: 'Automated build, test, and deployment pipelines that get code to production safely and quickly. GitHub Actions, GitLab CI, or your preferred platform.',
        },
        {
          title: 'Monitoring & Alerting',
          description: 'Comprehensive observability with Datadog, Prometheus, or CloudWatch. Know about problems before your users do.',
        },
        {
          title: 'Security & Compliance',
          description: 'Security best practices, penetration testing, and compliance frameworks (SOC 2, HIPAA, GDPR). Protecting your data and your customers.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Infrastructure Audit',
          description: 'Comprehensive review of your current infrastructure, identifying bottlenecks, security vulnerabilities, and cost optimization opportunities.',
        },
        {
          step: '02',
          title: 'Architecture Design',
          description: 'Designing the target state architecture with scalability, security, and cost in mind. Clear diagrams and documentation for stakeholder alignment.',
        },
        {
          step: '03',
          title: 'Migration Planning',
          description: 'Detailed migration plan with rollback procedures. We minimize risk and ensure business continuity throughout the transition.',
        },
        {
          step: '04',
          title: 'Infrastructure Build',
          description: 'Implementing infrastructure as code, setting up container orchestration, and configuring networking and security groups.',
        },
        {
          step: '05',
          title: 'CI/CD Implementation',
          description: 'Building automated pipelines for testing and deployment. Developers can ship with confidence knowing every change is validated.',
        },
        {
          step: '06',
          title: 'Monitoring & Handoff',
          description: 'Setting up comprehensive monitoring, alerting, and runbooks. Your team is equipped to operate the new infrastructure independently.',
        },
      ]}
      benefits={[
        'Infrastructure that scales automatically with demand',
        'Cost optimization — only pay for what you use',
        'Zero-downtime deployments with instant rollback',
        'Enterprise-grade security from the start',
        'Comprehensive monitoring and alerting',
        'Documentation and training for your team',
      ]}
      whyChooseHeadline="Why choose Cloud9 for cloud & DevOps"
      whyChooseDescription="Infrastructure that disappears. We build cloud solutions that scale, self-heal, and cost-optimize automatically."
      whyChooseUs={[
        {
          title: 'Auto-Scaling',
          detail: 'Infrastructure that grows with demand and shrinks when quiet. Pay only for what you use.',
          icon: 'cloud',
        },
        {
          title: 'Zero Downtime',
          detail: 'Deployments that never interrupt your users. Instant rollback when things go wrong.',
          icon: 'rocket',
        },
        {
          title: 'Infrastructure as Code',
          detail: 'Terraform, Pulumi — your infrastructure is reproducible, auditable, and version-controlled.',
          icon: 'code',
        },
        {
          title: 'Enterprise Security',
          detail: 'SOC 2, HIPAA, GDPR compliance. Security best practices baked in from the start.',
          icon: 'shield',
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
          id: '04',
          title: 'SaaS Products',
          tagline: 'From zero to launch, end-to-end',
          href: '/services/saas-products',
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

export default CloudDevOpsPage;
