import type {Metadata} from 'next';
import {absoluteUrl, companyName, serviceArea, seoCity, seoCountries} from './site-config';
import {homepageFaqs, homepageSeo, homepageServices, supportingServices} from './home-content';

export function pageMetadata(title: string, description: string, path: string, absoluteTitle = false): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl('/social-preview.png');
  const fullTitle = absoluteTitle ? title : `${title} | ${companyName}`;
  return {
    title: absoluteTitle ? {absolute: title} : title,
    description,
    ...(url ? {alternates: {canonical: url}} : {}),
    openGraph: {
      title: fullTitle, description, type: 'website', siteName: companyName,
      ...(url ? {url} : {}),
      ...(image ? {images: [{url: image, width: 1200, height: 630, alt: 'OrbisNexa Technologies — Software, Web & AI Development'}]} : {}),
    },
    twitter: {card: 'summary_large_image', title: fullTitle, description, ...(image ? {images: [image]} : {})},
  };
}

export function homepageStructuredData() {
  const id = (fragment: string) => absoluteUrl('/#' + fragment) || '#' + fragment;
  const organizationId = id('organization');
  const serviceItems = [...homepageServices, ...supportingServices];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organizationId, name: companyName,
        description: homepageSeo.summary,
        ...(absoluteUrl('/') ? {url: absoluteUrl('/'), logo: {'@type': 'ImageObject', url: absoluteUrl('/logo.png')}} : {}),
        ...(serviceArea.length ? {areaServed: [...(seoCity ? [{'@type': 'City', name: seoCity}] : []), ...seoCountries.map(name => ({'@type': 'Country', name}))]} : {}),
        knowsAbout: serviceItems.map(service => service.title),
      },
      {
        '@type': 'WebSite', '@id': id('website'), name: companyName,
        ...(absoluteUrl('/') ? {url: absoluteUrl('/')} : {}),
        inLanguage: 'en', publisher: {'@id': organizationId},
      },
      {
        '@type': 'WebPage', '@id': id('webpage'), name: homepageSeo.title,
        description: homepageSeo.description, inLanguage: 'en',
        ...(absoluteUrl('/') ? {url: absoluteUrl('/')} : {}),
        isPartOf: {'@id': id('website')}, about: {'@id': organizationId},
        mainEntity: {'@id': id('services')}, hasPart: [{'@id': id('faq')}],
      },
      {
        '@type': 'ItemList', '@id': id('services'), name: 'Software and digital development services',
        numberOfItems: serviceItems.length,
        itemListElement: serviceItems.map((service, index) => ({'@type': 'ListItem', position: index + 1, item: {'@id': id('service-' + service.slug)}})),
      },
      ...serviceItems.map(service => ({
        '@type': 'Service', '@id': id('service-' + service.slug), name: service.title,
        serviceType: service.title, description: service.description, provider: {'@id': organizationId},
        ...(absoluteUrl('/services/' + service.slug + '/') ? {url: absoluteUrl('/services/' + service.slug + '/')} : {}),
        ...(serviceArea.length ? {areaServed: serviceArea} : {}),
      })),
      {
        '@type': 'FAQPage', '@id': id('faq'), isPartOf: {'@id': id('webpage')},
        mainEntity: homepageFaqs.map(([question, answer], index) => ({
          '@type': 'Question', '@id': id('faq-' + (index + 1)), name: question,
          acceptedAnswer: {'@type': 'Answer', text: answer},
        })),
      },
    ],
  };
}

// Escape markup characters before embedding JSON in an HTML script element.
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
