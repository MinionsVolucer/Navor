import { siteConfig } from '@/shared/config/site';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/Imagens/navor-logo.svg`,
  description: siteConfig.description,
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
    siteConfig.social.youtube,
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      areaServed: 'BR',
      availableLanguage: ['Portuguese'],
    },
    {
      '@type': 'ContactPoint',
      contactType: 'privacy',
      email: siteConfig.contact.dpoEmail,
      areaServed: 'BR',
      availableLanguage: ['Portuguese'],
    },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cajamar',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: siteConfig.locale,
  publisher: { '@type': 'Organization', name: siteConfig.legalName },
};

export function buildBreadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
    })),
  };
}

export function buildFaq(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function buildWebPage({ name, description, url, datePublished, dateModified }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: url.startsWith('http') ? url : `${siteConfig.url}${url}`,
    inLanguage: siteConfig.locale,
    isPartOf: { '@type': 'WebSite', url: siteConfig.url, name: siteConfig.name },
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };
}
