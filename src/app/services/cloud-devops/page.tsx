import type { Metadata } from 'next';
import CloudDevOps from '@/views/services/CloudDevOps';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Cloud & DevOps Services',
  description:
    'Enterprise-grade cloud infrastructure and DevOps services on AWS, Azure, and GCP. We provide auto-scaling architecture, Kubernetes orchestration, infrastructure as code with Terraform, CI/CD pipelines, and comprehensive monitoring. SOC 2, HIPAA, GDPR compliance.',
  keywords:
    'cloud services, DevOps consulting, AWS solutions architect, Azure cloud services, Google Cloud Platform GCP, Kubernetes consulting, Docker containerization, Terraform infrastructure as code, CI CD pipeline, cloud migration, cloud security, SOC 2 compliance, monitoring alerting, cloud architecture, DevOps automation',
  canonicalUrl: '/services/cloud-devops',
});

export default function CloudDevOpsPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'Cloud & DevOps',
          serviceDescription:
            'Enterprise-grade cloud infrastructure on AWS, Azure, and GCP — auto-scaling, cost-optimized, and built with infrastructure as code.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'Cloud & DevOps', url: '/services/cloud-devops' },
          ],
        })}
      />
      <CloudDevOps />
    </>
  );
}
