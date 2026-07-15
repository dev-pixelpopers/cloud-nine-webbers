import { ServicePageLayout } from './ServicePageLayout';

const AIIntegrationPage = () => {
  return (
    <>
      <ServicePageLayout
      serviceNumber="06"
      serviceType="ai-integration"
      title="AI Integration"
      tagline="Practical AI and machine learning solutions — from custom ML models to LLM integration, delivering measurable business value without the hype."
      description="AI isn't magic — it's a tool. We help you identify where machine learning and LLM integration can genuinely improve your product or operations. No hype, no buzzwords — just practical implementations that deliver measurable value. We focus on solutions that work in the real world."
      approach="From custom ML models to GPT integration, we build AI features that solve real problems. Recommendation engines, content generation, predictive analytics — all tailored to your specific use case. We handle the complexity of model selection, training, and deployment so you can focus on outcomes."
      technologies={[
        'OpenAI GPT-4',
        'Claude',
        'LangChain',
        'Hugging Face',
        'TensorFlow',
        'PyTorch',
        'Pinecone',
        'Weaviate',
        'Amazon Bedrock',
        'Vertex AI',
        'Azure OpenAI',
        'Replicate',
      ]}
      features={[
        {
          title: 'LLM Integration',
          description: 'GPT-4, Claude, and open-source models integrated into your products. Chat interfaces, content generation, summarization, and more — powered by the latest AI.',
        },
        {
          title: 'Custom ML Models',
          description: 'When off-the-shelf solutions don\'t cut it, we build custom models trained on your data. Classification, regression, NLP — tailored to your exact requirements.',
        },
        {
          title: 'RAG Systems',
          description: 'Retrieval-Augmented Generation that grounds AI responses in your knowledge base. Accurate, up-to-date answers from your documentation and data.',
        },
        {
          title: 'Recommendation Engines',
          description: 'Personalized recommendations that drive engagement and revenue. Collaborative filtering, content-based, and hybrid approaches for your use case.',
        },
        {
          title: 'Predictive Analytics',
          description: 'Forecasting, churn prediction, and anomaly detection. Turn your historical data into actionable insights about the future.',
        },
        {
          title: 'AI-Powered Automation',
          description: 'Intelligent workflows that reduce manual work. Document processing, data extraction, and decision automation that saves time and reduces errors.',
        },
      ]}
      process={[
        {
          step: '01',
          title: 'Opportunity Assessment',
          description: 'We evaluate your use cases to identify where AI can add genuine value. Not every problem needs AI — we\'ll be honest about what will actually work.',
        },
        {
          step: '02',
          title: 'Data Evaluation',
          description: 'Assessing your data quality, availability, and privacy requirements. Good AI requires good data — we help you understand what\'s needed.',
        },
        {
          step: '03',
          title: 'Proof of Concept',
          description: 'Quick prototypes that validate feasibility and demonstrate value. See results in weeks, not months, before committing to full implementation.',
        },
        {
          step: '04',
          title: 'Model Development',
          description: 'Building, training, and fine-tuning models for your specific use case. Rigorous testing ensures reliable performance in production.',
        },
        {
          step: '05',
          title: 'Integration & Deployment',
          description: 'Seamlessly integrating AI capabilities into your existing systems. API design, caching, and fallback strategies for production reliability.',
        },
        {
          step: '06',
          title: 'Monitoring & Optimization',
          description: 'Ongoing monitoring of model performance and cost. Regular updates as new models and techniques become available.',
        },
      ]}
      benefits={[
        'Practical focus on business outcomes, not AI hype',
        'Experience across LLMs, ML, and traditional AI',
        'Production-ready implementations, not just demos',
        'Cost optimization for AI/ML infrastructure',
        'Privacy-conscious approach to data handling',
        'Ongoing support as the AI landscape evolves',
      ]}
      whyChooseHeadline="Why choose Cloud9 for AI integration"
      whyChooseDescription="Practical AI that delivers real business value. We cut through the hype and build solutions that actually work."
      whyChooseUs={[
        {
          title: 'No Hype, Just Results',
          detail: 'We focus on practical implementations that deliver measurable ROI, not buzzword bingo.',
          icon: 'star',
        },
        {
          title: 'LLM Experts',
          detail: 'GPT-4, Claude, open-source models — we know when to use what and how to optimize costs.',
          icon: 'lightning',
        },
        {
          title: 'Production-Ready',
          detail: 'AI that works in the real world with fallbacks, caching, and reliability built in.',
          icon: 'rocket',
        },
        {
          title: 'Privacy-First',
          detail: 'Data handling that respects privacy and compliance requirements. Your data stays yours.',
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

export default AIIntegrationPage;
