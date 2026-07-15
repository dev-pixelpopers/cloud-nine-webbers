import type { Metadata } from 'next';

export const SITE_NAME = 'Cloud9Webbers';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://cloud9webbers.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-image.png`;
export const DEFAULT_DESCRIPTION =
  'Cloud9Webbers - Premier software development agency specializing in web development, mobile apps, UI/UX design, SaaS products, cloud solutions, and AI integration. Transform your digital vision into reality.';

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} - Software Development Agency | Web, Mobile, AI & Cloud Solutions`;
  const fullUrl = canonicalUrl ? `${SITE_URL}${canonicalUrl}` : SITE_URL;

  return {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: SITE_NAME }],
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        },
    alternates: { canonical: fullUrl },
    openGraph: {
      type: 'website',
      url: fullUrl,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: 'en_US',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} - ${title || 'Software Development Agency'}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
      site: '@cloud9webbers',
      creator: '@cloud9webbers',
    },
    other: {
      'format-detection': 'telephone=no',
    },
  };
}

interface ServiceSchemaOptions {
  serviceName: string;
  serviceDescription: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
}

export function buildServiceSchemas({ serviceName, serviceDescription, breadcrumbs }: ServiceSchemaOptions): object[] {
  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceName,
      description: serviceDescription,
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Worldwide',
      },
      serviceType: serviceName,
    },
  ];

  if (breadcrumbs) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${item.url}`,
      })),
    });
  }

  return schemas;
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.png`,
  description: DEFAULT_DESCRIPTION,
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@cloud9webbers.com',
    contactType: 'customer service',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://twitter.com/cloud9webbers',
    'https://linkedin.com/company/cloud9webbers',
    'https://github.com/cloud9webbers',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '150',
    bestRating: '5',
    worstRating: '1',
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.png`,
  image: DEFAULT_OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  priceRange: '$$$',
  openingHours: 'Mo-Fr 09:00-18:00',
  email: 'hello@cloud9webbers.com',
};
