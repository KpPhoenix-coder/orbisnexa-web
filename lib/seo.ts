import {careersPath, careersTitle, careersDescription, vacancies, type Job, applicationPath} from './careers';
import {projectImage} from './image-sources';
import {industries} from './content';
import {articlePath, articlePhoto, posts, type Article} from './articles';
import {archivePath, pageItems} from './blog';
import {industriesOverviewSeo, industryContent} from './industry-content';
import {policies, type PolicySlug} from './legal-content';
import {portfolioSeo, portfolioFaqs, projects, projectPath, type Project} from './portfolio-content';
import type {Metadata} from 'next';
import {absoluteUrl, brandName, companyName, contactEmail, office, officePhone, officialProfiles, serviceArea, seoCity, seoCountries} from './site-config';
import {hireInquiry, hireLabel, hirePath} from './hiring';
import {companyDescription, homepageFaqs, homepageSeo, homepageServices, supportingServices} from './home-content';
import {aboutFaqs, aboutSeo} from './about-content';
import {softwareFaqs, softwareSeo, softwareServiceName} from './software-content';
import {serviceCatalog, servicesOverviewSeo, type ServiceDetailContent} from './service-content';

export function pageMetadata(title: string, description: string, path: string, absoluteTitle = false): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl('/social-preview.png');
  const fullTitle = absoluteTitle ? title : `${title} | ${title.length > 35 ? 'OrbisNest' : companyName}`;
  const imageAlt = 'OrbisNest Technologies — Software, Web & AI Development';
  return {
    title: {absolute: fullTitle},
    description,
    ...(url ? {alternates: {canonical: url}} : {}),
    openGraph: {
      title: fullTitle, description, type: 'website', siteName: brandName, locale: 'en_IN',
      ...(url ? {url} : {}),
      ...(image ? {images: [{url: image, width: 1200, height: 630, type: 'image/png', alt: imageAlt}]} : {}),
    },
    twitter: {card: 'summary_large_image', title: fullTitle, description, ...(image ? {images: [{url: image, alt: imageAlt}]} : {})},
  };
}

function siteEntityId(fragment: string) {
  return absoluteUrl('/#' + fragment) || '#' + fragment;
}

export const inquiryPages = {
  project: {
    path: '/contact/', label: 'Contact Us', title: 'Contact OrbisNest in Ahmedabad | Project Inquiries',
    description: 'Request a software development estimate or discuss a website, app, CRM or AI project. Contact OrbisNest Technologies in Ahmedabad, Gujarat, India.',
  },
  hiring: {
    path: hireInquiry, label: 'Hiring inquiry', title: 'Hire a Developer or Dedicated Team | OrbisNest Inquiry',
    description: 'Request developer availability and rates from OrbisNest in India. Share the role, technology, team size, preferred start and time zone you need.',
  },
};

export function inquiryMetadata(kind: keyof typeof inquiryPages) {
  const {path, title, description} = inquiryPages[kind];
  return pageMetadata(title, description, path, true);
}

export function inquiryStructuredData(kind: keyof typeof inquiryPages) {
  const {path, label, title, description} = inquiryPages[kind];
  const url = absoluteUrl(path) || path;
  const trail = [['Home', '/'], ...(kind === 'hiring' ? [[hireLabel, hirePath]] : []), [label, path]];
  return {
    '@context': 'https://schema.org', '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'ContactPage', '@id': url + '#page', url, name: title, description, inLanguage: 'en',
        isPartOf: {'@id': siteEntityId('website')}, mainEntity: {'@id': siteEntityId('organization')},
        breadcrumb: {'@id': url + '#breadcrumb'},
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: trail.map(([name, href], i) => ({
          '@type': 'ListItem', name, position: i + 1, item: absoluteUrl(href) || href,
        })),
      },
    ],
  };
}

export function careersStructuredData(job?: Job) {
  const path = job ? applicationPath(job) : careersPath;
  const url = absoluteUrl(path) || path;
  const trail = [['Home', '/'], ['Careers', careersPath]];
  if (job) trail.push([job.title, path]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': job ? 'WebPage' : 'CollectionPage', '@id': url + '#page', url,
        name: job ? 'Apply for ' + job.title : careersTitle,
        description: job ? job.description : careersDescription, inLanguage: 'en',
        isPartOf: {'@id': siteEntityId('website')}, breadcrumb: {'@id': url + '#breadcrumb'},
        ...(!job && vacancies.length ? {mainEntity: {
          '@type': 'ItemList', itemListElement: vacancies.map((role, i) => ({
            '@type': 'ListItem', position: i+1, name: role.title, url: url + '#' + role.slug,
          })),
        }} : {}),
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: trail.map(([name, href], i) => ({
          '@type': 'ListItem', name, position: i + 1, item: absoluteUrl(href) || href,
        })),
      },
    ],
  };
}

export function archiveCopy(page: number) {
  const topics = [...new Set(pageItems(posts, page).map(post => post.category))];
  const subjects = new Intl.ListFormat('en', {type: 'conjunction'}).format(topics.slice(0, 4));
  return {
    title: 'Software Development & AI Blog' + (page > 1 ? ' – Page ' + page : ''),
    description: page === 1
      ? 'Read practical software development guides from OrbisNest. Explore CRM migration, AI automation, mobile apps and industry workflows with worked examples.'
      : `Read OrbisNest guides on ${subjects}. Explore examples and checklists in our software blog, page ${page}.`,
  };
}

export function archiveMetadata(page: number) {
  const {title, description} = archiveCopy(page);
  return pageMetadata(title, description, archivePath(page));
}

export function archiveStructuredData(posts: Article[], page: number) {
  const url = absoluteUrl(archivePath(page)) || archivePath(page);
  const articles = pageItems(posts, page);
  const {title, description} = archiveCopy(page);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type':'CollectionPage', '@id': url + '#page', url,
        name: title, description, inLanguage:'en',
        isPartOf: {'@id':siteEntityId('website')}, publisher: {'@id':siteEntityId('organization')},
        mainEntity: {'@id':url + '#articles'}, breadcrumb: {'@id':url + '#breadcrumb'},
      },
      {
        '@type':'ItemList', '@id': url + '#articles', numberOfItems: articles.length,
        itemListElement: articles.map((post, index) => ({
          '@type':'ListItem', position:index + 1, name:post.title,
          url:absoluteUrl(articlePath(post)) || articlePath(post),
        })),
      },
      {
        '@type':'BreadcrumbList', '@id':url + '#breadcrumb',
        itemListElement: [
          {'@type':'ListItem', position:1, name:'Home', item:absoluteUrl('/')},
          {'@type':'ListItem', position:2, name:'Blog', item:absoluteUrl('/blog/')},
          ...(page > 1 ? [{'@type':'ListItem', position:3, name:'Page ' + page, item:url}] : []),
        ],
      },
    ],
  };
}

export function articleMetadata(post: Article): Metadata {
  const meta = pageMetadata(post.seoTitle + ' | OrbisNest', post.description, articlePath(post), true);
  const image = {
    url: absoluteUrl(articlePhoto(post)) || articlePhoto(post),
    width: 1440, height: post.photo.height, type: 'image/webp', alt: post.photo.alt,
  };
  return {
    ...meta,
    openGraph: {...meta.openGraph, type: 'article', section: post.category, modifiedTime: post.updated,
      publishedTime: post.published, authors: [companyName], images: [image]},
    twitter: {...meta.twitter, card: 'summary_large_image', images: [image]},
  };
}

export function articleStructuredData(post: Article) {
  const url = absoluteUrl(articlePath(post)) || articlePath(post);
  const publisher = {'@id': siteEntityId('organization')};
  const service = {
    '@type':'Service', '@id':siteEntityId('service-' + post.service.slug), name:post.service.name,
    url:absoluteUrl('/services/' + post.service.slug + '/'), provider:publisher,
  };
  const about = post.industry ? [{
    '@type':'Service', '@id':siteEntityId('service-' + post.industry), name:industryContent[post.industry].title,
    url:absoluteUrl('/industries/' + post.industry + '/'), provider:publisher,
  }, service] : service;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'BlogPosting', '@id': url + '#article', url, mainEntityOfPage: url,
        headline: post.title, description: post.description, articleSection: post.category,
        about,
        citation:post.sections.flatMap(section => section.reference ? [section.reference.href] : []),
        image: absoluteUrl(articlePhoto(post)) || articlePhoto(post),
        inLanguage: 'en', author: publisher, publisher, datePublished: post.published, dateModified: post.updated,
        abstract: post.intro,
        isPartOf: {'@type':'Blog', name:'OrbisNest blog', url:absoluteUrl('/blog/')},
        hasPart: post.sections.map(section => ({
          '@type':'WebPageElement', name:section.title, url:url + '#' + section.id,
        })),
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: [
          {'@type':'ListItem', position:1, name:'Home', item:absoluteUrl('/')},
          {'@type':'ListItem', position:2, name:'Blog', item:absoluteUrl('/blog/')},
          {'@type':'ListItem', position:3, name:post.title, item:url},
        ],
      },
    ],
  };
}

function companyStructuredData() {
  const id = siteEntityId;
  const organizationId = id('organization');
  const serviceItems = [...homepageServices, ...supportingServices];
  return [
      {
        '@type': 'Organization', '@id': organizationId, name: companyName,
        alternateName: brandName, description: companyDescription,
        ...(officialProfiles.length ? {sameAs: officialProfiles} : {}),
        ...(absoluteUrl('/') ? {
          url: absoluteUrl('/'),
          logo: {'@type': 'ImageObject', '@id': id('logo'), url: absoluteUrl('/brand-icon.png'), width: 192, height: 192, caption: companyName},
        } : {}),
        telephone: officePhone.replace(/\s/g, ''), email: contactEmail,
        address: {
          '@type': 'PostalAddress', streetAddress: office.street + ', ' + office.neighbourhood,
          addressLocality: office.city, addressRegion: office.region,
          postalCode: office.postalCode, addressCountry: office.countryCode,
        },
        contactPoint: {
          '@type': 'ContactPoint', contactType: 'sales', url: absoluteUrl('/contact/'),
          telephone: officePhone.replace(/\s/g, ''), email: contactEmail, availableLanguage: 'English',
        },
        ...(serviceArea.length ? {areaServed: [...(seoCity ? [{'@type': 'City', name: seoCity}] : []), ...seoCountries.map(name => ({'@type': 'Country', name}))]} : {}),
        knowsAbout: serviceItems.map(service => service.title),
      },
      {
        '@type': 'WebSite', '@id': id('website'), name: brandName, alternateName: companyName,
        ...(absoluteUrl('/') ? {url: absoluteUrl('/')} : {}),
        inLanguage: 'en', publisher: {'@id': organizationId},
      },
  ];
}

export function policyStructuredData(slug: PolicySlug) {
  const {title, description, updated} = policies[slug];
  const path = '/' + slug + '/';
  const url = absoluteUrl(path) || path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: title, description,
        dateModified: updated, inLanguage: 'en', isPartOf: {'@id': siteEntityId('website')},
        publisher: {'@id': siteEntityId('organization')}, breadcrumb: {'@id': url + '#breadcrumb'},
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') || '/'},
          {'@type': 'ListItem', position: 2, name: title, item: url},
        ],
      },
    ],
  };
}

export function homepageStructuredData() {
  const id = siteEntityId;
  const organizationId = id('organization');
  const serviceItems = [...homepageServices, ...supportingServices];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'WebPage', '@id': id('webpage'), name: homepageSeo.title,
        description: homepageSeo.description, inLanguage: 'en',
        ...(absoluteUrl('/') ? {url: absoluteUrl('/')} : {}),
        isPartOf: {'@id': id('website')}, about: {'@id': organizationId}, publisher: {'@id': organizationId},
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

export function aboutStructuredData() {
  const id = (fragment: string) => absoluteUrl('/about/#' + fragment) || '/about/#' + fragment;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'AboutPage', '@id': id('webpage'), name: aboutSeo.title,
        description: aboutSeo.description, inLanguage: 'en',
        ...(absoluteUrl('/about/') ? {url: absoluteUrl('/about/')} : {}),
        isPartOf: {'@id': siteEntityId('website')},
        about: {'@id': siteEntityId('organization')},
        mainEntity: {'@id': siteEntityId('organization')},
        breadcrumb: {'@id': id('breadcrumb')},
        hasPart: [{'@id': id('about-faq')}],
      },
      {
        '@type': 'BreadcrumbList', '@id': id('breadcrumb'),
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', ...(absoluteUrl('/') ? {item: absoluteUrl('/')} : {})},
          {'@type': 'ListItem', position: 2, name: 'About Us', ...(absoluteUrl('/about/') ? {item: absoluteUrl('/about/')} : {})},
        ],
      },
      {
        '@type': 'FAQPage', '@id': id('about-faq'), isPartOf: {'@id': id('webpage')},
        mainEntity: aboutFaqs.map(([question, answer], index) => ({
          '@type': 'Question', '@id': id('about-question-' + (index + 1)), name: question,
          acceptedAnswer: {'@type': 'Answer', text: answer},
        })),
      },
    ],
  };
}

export function softwareStructuredData() {
  return serviceStructuredData({slug: 'software-development', name: softwareServiceName, seo: softwareSeo, faqs: softwareFaqs}, 'software');
}

export function serviceStructuredData(service: Pick<ServiceDetailContent, 'slug' | 'name' | 'seo' | 'faqs'>, prefix = service.slug, section: 'services' | 'industries' | 'root' = 'services') {
  const root = section === 'root' ? '/' : '/' + section + '/';
  const path = root + service.slug + '/';
  const id = (fragment: string) => absoluteUrl(path + '#' + fragment) || path + '#' + fragment;
  const serviceId = siteEntityId('service-' + service.slug);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'WebPage', '@id': id('webpage'), name: service.seo.title,
        description: service.seo.description, inLanguage: 'en',
        ...(absoluteUrl(path) ? {url: absoluteUrl(path)} : {}),
        isPartOf: {'@id': siteEntityId('website')},
        about: {'@id': serviceId}, mainEntity: {'@id': serviceId},
        publisher: {'@id': siteEntityId('organization')},
        breadcrumb: {'@id': id('breadcrumb')}, hasPart: [{'@id': id(prefix + '-faq')}],
      },
      {
        '@type': 'Service', '@id': serviceId, name: service.name,
        serviceType: service.name, description: service.seo.summary,
        provider: {'@id': siteEntityId('organization')},
        ...(absoluteUrl(path) ? {url: absoluteUrl(path)} : {}),
        ...(serviceArea.length ? {areaServed: serviceArea} : {}),
      },
      {
        '@type': 'BreadcrumbList', '@id': id('breadcrumb'),
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', ...(absoluteUrl('/') ? {item: absoluteUrl('/')} : {})},
          ...(section === 'root' ? [] : [
            {'@type': 'ListItem', position: 2, name: section === 'services' ? 'Services' : 'Industries', ...(absoluteUrl(root) ? {item: absoluteUrl(root)} : {})},
          ]),
          {'@type': 'ListItem', position: section === 'root' ? 2 : 3, name: service.name, ...(absoluteUrl(path) ? {item: absoluteUrl(path)} : {})},
        ],
      },
      {
        '@type': 'FAQPage', '@id': id(prefix + '-faq'), isPartOf: {'@id': id('webpage')},
        mainEntity: service.faqs.map(([question, answer], index) => ({
          '@type': 'Question', '@id': id(prefix + '-question-' + (index + 1)), name: question,
          acceptedAnswer: {'@type': 'Answer', text: answer},
        })),
      },
    ],
  };
}

export function servicesOverviewStructuredData() {
  const id = (fragment: string) => absoluteUrl('/services/#' + fragment) || '/services/#' + fragment;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'CollectionPage', '@id': id('webpage'), name: servicesOverviewSeo.title,
        description: servicesOverviewSeo.description, inLanguage: 'en',
        ...(absoluteUrl('/services/') ? {url: absoluteUrl('/services/')} : {}),
        isPartOf: {'@id': siteEntityId('website')}, about: {'@id': siteEntityId('organization')},
        mainEntity: {'@id': id('service-catalog')}, breadcrumb: {'@id': id('breadcrumb')},
      },
      {
        '@type': 'ItemList', '@id': id('service-catalog'), name: 'OrbisNest development and design services',
        numberOfItems: serviceCatalog.length,
        itemListElement: serviceCatalog.map((service, index) => ({'@type': 'ListItem', position: index + 1, item: {'@id': siteEntityId('service-' + service.slug)}})),
      },
      ...serviceCatalog.map(service => ({
        '@type': 'Service', '@id': siteEntityId('service-' + service.slug), name: service.name,
        serviceType: service.name, description: service.description,
        provider: {'@id': siteEntityId('organization')},
        ...(absoluteUrl('/services/' + service.slug + '/') ? {url: absoluteUrl('/services/' + service.slug + '/')} : {}),
        ...(serviceArea.length ? {areaServed: serviceArea} : {}),
      })),
      {
        '@type': 'BreadcrumbList', '@id': id('breadcrumb'),
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', ...(absoluteUrl('/') ? {item: absoluteUrl('/')} : {})},
          {'@type': 'ListItem', position: 2, name: 'Services', ...(absoluteUrl('/services/') ? {item: absoluteUrl('/services/')} : {})},
        ],
      },
    ],
  };
}

// Escape markup characters before embedding JSON in an HTML script element.
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}



export function portfolioStructuredData() {
  const url = absoluteUrl('/portfolio/');
  const id = (part: string) => (url || '/portfolio/') + '#' + part;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'CollectionPage', '@id': id('page'), url,
        name: portfolioSeo.title, description: portfolioSeo.description,
        isPartOf: {'@id': siteEntityId('website')},
        publisher: {'@id': siteEntityId('organization')},
        breadcrumb: {'@id': id('breadcrumb')},
        mainEntity: {'@id': id('projects')},
        hasPart: [{'@id': id('faq')}],
      },
      {
        '@type': 'BreadcrumbList', '@id': id('breadcrumb'),
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/')},
          {'@type': 'ListItem', position: 2, name: 'Portfolio', item: url},
        ],
      },
      {
        '@type': 'ItemList', '@id': id('projects'), numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem', position: index + 1,
          item: {
            '@type': 'CreativeWork', name: project.name, description: project.summary,
            url: absoluteUrl(projectPath(project)), image: absoluteUrl('/portfolio/' + project.image + '.webp'),
          },
        })),
      },
      {
        '@type': 'FAQPage', '@id': id('faq'), isPartOf: {'@id': id('page')},
        mainEntity: portfolioFaqs.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text},
        })),
      },
    ],
  };
}

export function projectMetadata(project: Project): Metadata {
  const meta = pageMetadata(project.title, project.description, projectPath(project));
  const {src, width, height} = projectImage(project.image);
  const image = {
    url: absoluteUrl(src) || src,
    alt: project.alt, type: 'image/webp',
    width, height,
  };
  return {
    ...meta,
    openGraph: {...meta.openGraph, images: [image]},
    twitter: {...meta.twitter, card: 'summary_large_image', images: [image]},
  };
}

export function projectStructuredData(project: Project) {
  const url = absoluteUrl(projectPath(project)) || projectPath(project);
  const org = {'@id': siteEntityId('organization')};
  const image = absoluteUrl('/portfolio/' + project.image + '.webp');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: project.title,
        description: project.description, inLanguage: 'en', publisher: org,
        isPartOf: {'@id': siteEntityId('website')},
        breadcrumb: {'@id': url + '#breadcrumb'},
        mainEntity: {'@id': url + '#project'}, image,
      },
      {
        '@type': 'CreativeWork', '@id': url + '#project', name: project.name,
        genre: project.category, description: project.overview, image, url,
        creator: org, mainEntityOfPage: {'@id': url + '#page'},
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/')},
          {'@type': 'ListItem', position: 2, name: 'Portfolio', item: absoluteUrl('/portfolio/')},
          {'@type': 'ListItem', position: 3, name: project.short, item: url},
        ],
      },
    ],
  };
}

export function industriesOverviewStructuredData() {
  const root = '/industries/';
  const id = (key: string) => absoluteUrl(root + '#' + key) || root + '#' + key;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...companyStructuredData(),
      {
        '@type': 'CollectionPage', '@id': id('webpage'), url: absoluteUrl(root),
        name: industriesOverviewSeo.title, description: industriesOverviewSeo.description,
        inLanguage: 'en', isPartOf: {'@id': siteEntityId('website')},
        publisher: {'@id': siteEntityId('organization')},
        breadcrumb: {'@id': id('breadcrumb')}, mainEntity: {'@id': id('industries-list')},
      },
      {
        '@type': 'ItemList', '@id': id('industries-list'), name: 'Industries we serve',
        numberOfItems: industries.length,
        itemListElement: industries.map(({slug,title,description},index) => ({
          '@type': 'ListItem', position: index+1, name: title, description,
          url: absoluteUrl(root+slug+'/') || root+slug+'/',
        })),
      },
      {
        '@type': 'BreadcrumbList', '@id': id('breadcrumb'),
        itemListElement: [
          {'@type':'ListItem', position:1, name:'Home', item:absoluteUrl('/')},
          {'@type':'ListItem', position:2, name:'Industries', item:absoluteUrl(root)},
        ],
      },
    ],
  };
}
