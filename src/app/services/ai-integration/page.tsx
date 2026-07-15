import type { Metadata } from 'next';
import AIIntegration from '@/views/services/AIIntegration';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, buildServiceSchemas } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AI Integration & Machine Learning Services',
  description:
    'Practical AI and machine learning solutions for your business. From GPT-4 and Claude LLM integration to custom ML models, RAG systems, recommendation engines, and predictive analytics. We deliver measurable AI value without the hype.',
  keywords:
    'AI integration services, machine learning development, LLM integration, GPT-4 integration, Claude AI, ChatGPT integration, custom ML models, RAG retrieval augmented generation, recommendation engine, predictive analytics, AI automation, NLP natural language processing, AI consulting, artificial intelligence development, AI for business',
  canonicalUrl: '/services/ai-integration',
});

export default function AIIntegrationPage() {
  return (
    <>
      <JsonLd
        schemas={buildServiceSchemas({
          serviceName: 'AI Integration',
          serviceDescription:
            'Practical AI and machine learning solutions — from custom ML models to LLM integration, delivering measurable business value without the hype.',
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/#services' },
            { name: 'AI Integration', url: '/services/ai-integration' },
          ],
        })}
      />
      <AIIntegration />
    </>
  );
}
