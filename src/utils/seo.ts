export interface SEOProps {
  title: string;
  description: string;
  url: string;
  locale: 'en' | 'id';
  type?: 'website' | 'article';
}

export function generateProfessionalServiceSchema({
  name = 'Revanza',
  description = 'Data automation, dashboards, and API integrations for Indonesian SMEs',
  services = [
    'Data Automation',
    'Dashboard Development',
    'Web Application Development',
    'System Integration',
    'API Development'
  ],
  areaServed = 'Indonesia',
  priceRange = 'Rp 15,000,000 - Rp 90,000,000'
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name,
    description,
    areaServed,
    priceRange,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Transformation Services',
      itemListElement: services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service
        }
      }))
    }
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function generateArticleSchema({
  title,
  description,
  url,
  datePublished,
  author = 'Revanza'
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  author?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    author: {
      '@type': 'Person',
      name: author
    },
    publisher: {
      '@type': 'Organization',
      name: 'Revanza',
      logo: {
        '@type': 'ImageObject',
        url: 'https://revanza.vercel.app/logo.png'
      }
    }
  };
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}