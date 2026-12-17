const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

function sourceModules(env = {}) {
  const cache = new Map();
  function load(filename) {
    filename = path.resolve(filename);
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = {exports: {}};
    cache.set(filename, module);
    const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}}).outputText;
    const localRequire = name => {
      assert(name.startsWith('.') || name.startsWith('@/'), 'SEO source tests only load project modules');
      return load(name.startsWith('@/') ? path.join(root, name.slice(2) + '.ts') : path.resolve(path.dirname(filename), name + '.ts'));
    };
    vm.runInNewContext('(function(require,module,exports){' + code + '\n})', {process: {env}, URL, console}, {filename})(localRequire, module, module.exports);
    return module.exports;
  }
  return file => load(path.join(root, file));
}

const empty = sourceModules();
const emptyMetadata = empty('lib/seo.ts').pageMetadata('Services', 'Service description', '/services/');
assert.equal(emptyMetadata.alternates, undefined);
assert.equal(emptyMetadata.openGraph.url, undefined);
assert.equal(emptyMetadata.openGraph.images, undefined);
assert.equal(empty('lib/site-config.ts').serviceArea.length, 0);

const configured = sourceModules({NEXT_PUBLIC_SITE_URL: 'https://seo-example.invalid/', NEXT_PUBLIC_SEO_CITY: 'Ahmedabad', NEXT_PUBLIC_SEO_COUNTRIES: 'India, United Arab Emirates, India'});
const config = configured('lib/site-config.ts');
assert.equal(config.siteUrl, 'https://seo-example.invalid');
assert.equal(config.seoCountries.length, 2);
const sitemap = configured('app/sitemap.ts').default();
const articles = configured('lib/articles.ts');
const archive = configured('lib/blog.ts');
for (const field of ['slug', 'title', 'seoTitle', 'description']) {
  assert.equal(new Set(articles.posts.map(post => post[field])).size, articles.posts.length, 'Duplicate article ' + field);
}
const {services, industries} = configured('lib/content.ts');
const archivePages = archive.archivePages(articles.posts.length);
assert.equal(sitemap.length, 11 + services.length + industries.length +
  configured('lib/portfolio-content.ts').projects.length + archivePages.length + articles.posts.length);
assert.equal(new Set(sitemap.map(entry => entry.url)).size, sitemap.length);
assert(sitemap.every(entry => entry.url.startsWith('https://seo-example.invalid/')));
assert.equal(empty('app/sitemap.ts').default().length, 0);
assert.equal(configured('app/robots.ts').default().sitemap, 'https://seo-example.invalid/sitemap.xml');
assert(configured('lib/home-content.ts').homepageSeo.summary.includes('Ahmedabad, India, United Arab Emirates'));
const seo = configured('lib/seo.ts');
const metadata = seo.pageMetadata('Services', 'Service description', '/services/');
assert.equal(metadata.alternates.canonical, 'https://seo-example.invalid/services/');
assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
assert.equal(metadata.openGraph.images[0].url, 'https://seo-example.invalid/social-preview.png');
assert.equal(metadata.twitter.images[0].url, metadata.openGraph.images[0].url);
const graph = seo.homepageStructuredData()['@graph'];
assert.equal(graph.filter(item => item['@type'] === 'Service').length, 8);
assert.equal(graph.find(item => item['@type'] === 'Organization').areaServed.length, 3);
assert(!JSON.stringify(graph).match(/aggregateRating|reviewCount|foundingDate/));
const org = graph.find(item => item['@type'] === 'Organization');
const website = graph.find(item => item['@type'] === 'WebSite');
assert.equal(org.alternateName, 'OrbisNest');
assert.equal(website.name, org.alternateName);
assert.equal(website.alternateName, org.name);
assert.equal(website.publisher['@id'], org['@id']);
const linkedin = 'https://www.linkedin.com/company/orbisnest-technologies/';
assert.deepEqual([...org.sameAs], [linkedin]);
const profile = 'https://profiles.invalid/orbisnest';
const withProfiles = sourceModules({NEXT_PUBLIC_ORGANIZATION_PROFILES: profile + ', ' + profile});
const identity = withProfiles('lib/seo.ts').homepageStructuredData()['@graph'].find(entry => entry['@type'] === 'Organization');
assert.deepEqual([...identity.sameAs], [linkedin, profile]);
assert.equal(org.address.addressLocality, config.office.city);
assert.equal(org.address.streetAddress, config.office.street + ', ' + config.office.neighbourhood);
assert.equal(org.telephone, config.officePhone.replace(/\s/g, ''));
assert.equal(org.contactPoint.url, config.siteUrl + '/contact/');
const aboutContent = configured('lib/about-content.ts');
const aboutMetadata = seo.pageMetadata(aboutContent.aboutSeo.title, aboutContent.aboutSeo.description, '/about/', true);
assert.equal(aboutMetadata.alternates.canonical, 'https://seo-example.invalid/about/');
assert.equal(aboutMetadata.openGraph.url, aboutMetadata.alternates.canonical);
assert.equal(aboutMetadata.title.absolute, aboutContent.aboutSeo.title);
assert(aboutContent.aboutSeo.summary.includes('Ahmedabad, India, United Arab Emirates'));
const aboutGraph = seo.aboutStructuredData()['@graph'];
const aboutPage = aboutGraph.find(item => item['@type'] === 'AboutPage');
assert.equal(aboutPage.url, 'https://seo-example.invalid/about/');
assert.equal(aboutPage.mainEntity['@id'], 'https://seo-example.invalid/#organization');
assert.equal(aboutPage.isPartOf['@id'], 'https://seo-example.invalid/#website');
const aboutBreadcrumb = aboutGraph.find(item => item['@type'] === 'BreadcrumbList');
assert.equal(aboutBreadcrumb.itemListElement[0].item, 'https://seo-example.invalid/');
assert.equal(aboutBreadcrumb.itemListElement[1].item, aboutPage.url);
assert(!JSON.stringify(aboutGraph).match(/aggregateRating|reviewCount|foundingDate|numberOfEmployees/));
assert.equal(empty('lib/seo.ts').aboutStructuredData()['@graph'].find(item => item['@type'] === 'AboutPage').url, undefined);
const softwareContent = configured('lib/software-content.ts');
const softwareMetadata = seo.pageMetadata(softwareContent.softwareSeo.title, softwareContent.softwareSeo.description, softwareContent.softwarePath, true);
assert.equal(softwareMetadata.alternates.canonical, 'https://seo-example.invalid/services/software-development/');
assert.equal(softwareMetadata.openGraph.url, softwareMetadata.alternates.canonical);
assert.equal(softwareMetadata.title.absolute, softwareContent.softwareSeo.title);
const softwareGraph = seo.softwareStructuredData()['@graph'];
const softwareService = softwareGraph.find(item => item['@type'] === 'Service');
assert.equal(softwareService['@id'], graph.find(item => item['@type'] === 'Service' && item.serviceType === 'Custom Software Development')['@id']);
assert.equal(softwareService.provider['@id'], 'https://seo-example.invalid/#organization');
assert.equal(softwareService.url, softwareMetadata.alternates.canonical);
assert.equal(softwareService.areaServed.length, 3);
assert(softwareService.description.includes('Ahmedabad, India, United Arab Emirates'));
const softwarePage = softwareGraph.find(item => item['@type'] === 'WebPage');
assert.equal(softwarePage.mainEntity['@id'], softwareService['@id']);
assert.equal(softwarePage.isPartOf['@id'], 'https://seo-example.invalid/#website');
const softwareBreadcrumb = softwareGraph.find(item => item['@type'] === 'BreadcrumbList');
assert.equal(softwareBreadcrumb.itemListElement.length, 3);
assert.equal(softwareBreadcrumb.itemListElement[1].item, 'https://seo-example.invalid/services/');
assert.equal(softwareBreadcrumb.itemListElement[2].item, softwareService.url);
assert(!JSON.stringify(softwareGraph).match(/aggregateRating|reviewCount|foundingDate|priceCurrency/));
assert.equal(empty('lib/seo.ts').softwareStructuredData()['@graph'].find(item => item['@type'] === 'Service').url, undefined);
const serviceContent = configured('lib/service-content.ts');
const emptyServiceContent = empty('lib/service-content.ts');
assert.equal(serviceContent.serviceDetails.length, 7);
assert.equal(serviceContent.serviceCatalog.length, 8);
assert.equal(new Set(serviceContent.serviceCatalog.map(service => service.slug)).size, 8);
assert.equal(new Set(serviceContent.serviceCatalog.map(service => service.seo.title)).size, 8);
const technologyLookup = new Map(configured('lib/technologies.ts').technologyGroups.flatMap(group => group.items).map(item => [item.name, item.logo]));
for (const service of serviceContent.serviceDetails) {
  assert.equal(service.solutions.length, 6);
  assert(service.faqs.length >= 6);
  assert.equal(new Set(service.faqs.map(([question]) => question)).size, service.faqs.length);
  assert.equal(service.process.length, 5);
  assert.equal(service.benefits.length, 3);
  const servicePath = '/services/' + service.slug + '/';
  const serviceMetadata = seo.pageMetadata(service.seo.title, service.seo.description, servicePath, true);
  assert.equal(serviceMetadata.alternates.canonical, 'https://seo-example.invalid' + servicePath);
  assert.equal(serviceMetadata.openGraph.url, serviceMetadata.alternates.canonical);
  assert.equal(serviceMetadata.title.absolute, service.seo.title);
  const serviceGraph = seo.serviceStructuredData(service)['@graph'];
  const entity = serviceGraph.find(item => item['@type'] === 'Service');
  assert.equal(entity['@id'], graph.find(item => item['@id'].endsWith('#service-' + service.slug))['@id']);
  assert.equal(entity.provider['@id'], 'https://seo-example.invalid/#organization');
  assert.equal(entity.areaServed.length, 3);
  assert(entity.description.includes('Ahmedabad, India, United Arab Emirates'));
  assert.equal(serviceGraph.find(item => item['@type'] === 'WebPage').mainEntity['@id'], entity['@id']);
  assert.equal(serviceGraph.find(item => item['@type'] === 'BreadcrumbList').itemListElement[2].item, entity.url);
  assert(!JSON.stringify(serviceGraph).match(/aggregateRating|reviewCount|foundingDate|priceCurrency/));
  const emptyService = emptyServiceContent.getServiceDetail(service.slug);
  assert.equal(empty('lib/seo.ts').serviceStructuredData(emptyService)['@graph'].find(item => item['@type'] === 'Service').url, undefined);
  for (const group of service.technologies) for (const name of group.names) {
    assert(technologyLookup.has(name), 'Technology must have an official local logo: ' + name);
    assert(fs.existsSync(path.join(root, 'public', technologyLookup.get(name).slice(1))));
  }
  for (const slug of service.related) assert(serviceContent.serviceCatalog.some(item => item.slug === slug), 'Related service must exist');
}
const overviewGraph = seo.servicesOverviewStructuredData()['@graph'];
assert.equal(overviewGraph.find(item => item['@type'] === 'CollectionPage').url, 'https://seo-example.invalid/services/');
assert.equal(overviewGraph.find(item => item['@type'] === 'ItemList').numberOfItems, 8);
assert.equal(overviewGraph.filter(item => item['@type'] === 'Service').length, 8);
for (const value of ['ftp://seo-example.invalid', 'https://seo-example.invalid/subfolder', 'https://user:pass@seo-example.invalid']) {
  assert.throws(() => sourceModules({NEXT_PUBLIC_SITE_URL: value})('lib/site-config.ts'));
}
const hostile = {content: '</script><script>example</script>'};
const serialized = seo.serializeJsonLd(hostile);
assert(!serialized.includes('<'));
assert.deepEqual(JSON.parse(serialized), hostile);
console.log('Passed dynamic SEO configuration, URL, service-area and JSON-LD safety checks.');
console.log('Passed About page metadata, shared organization identity and breadcrumb checks.');
console.log('Passed Software Development metadata, service identity, market and breadcrumb checks.');
console.log('Passed all seven service configurations, schema identities, related services and technology assets.');

// npm run build prerenders content into .next. A static export uses out/ instead.
const output = path.resolve(root, process.argv[2] || process.env.NEXT_DIST_DIR || '.next');
const serverApp = path.join(output, 'server', 'app');
const serverBuild = fs.existsSync(path.join(serverApp, 'index.html'));
function siteFile(...parts) {
  if (!serverBuild) return path.join(output, ...parts);
  const file = path.posix.join(...parts).replace(/^\/+/, '');
  if (file.endsWith('index.html')) return path.join(serverApp, file.replace(/\/index\.html$/, '.html'));
  if (['sitemap.xml', 'robots.txt', 'llms.txt'].includes(file)) return path.join(serverApp, file + '.body');
  return path.join(root, 'public', file);
}
const html = fs.readFileSync(siteFile('index.html'), 'utf8');
const json = html.match(/<script\b[^>]*id="homepage-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert(json, 'Homepage structured data must be present in exported HTML');
const exportedGraph = JSON.parse(json[1])['@graph'];
assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'Homepage must have one stable H1');
assert(html.includes('Software, Web &amp;') && html.includes('AI Development.'));
assert(html.includes('name="description"') && html.includes('property="og:title"') && html.includes('name="twitter:card"'));
assert(!html.includes('http://localhost:3000'), 'Metadata must not publish a localhost origin');
const decode = text => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const visible = decode(html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const faq = exportedGraph.find(item => item['@type'] === 'FAQPage');
assert(faq.mainEntity.length >= 6);
for (const question of faq.mainEntity) {
  assert(visible.includes(question.name), 'Schema question must also be visible');
  assert(visible.includes(question.acceptedAnswer.text), 'Schema answer must also be visible');
}
for (const service of exportedGraph.filter(item => item['@type'] === 'Service')) {
  assert(visible.includes(service.name), 'Schema service must also be visible');
}
const aboutHtml = fs.readFileSync(siteFile('about/index.html'), 'utf8');
assert.equal((aboutHtml.match(/<h1(?:\s|>)/g) || []).length, 1, 'About page must have one H1');
assert(aboutHtml.includes('About OrbisNest.') && aboutHtml.includes('Technology with purpose.'));
assert(aboutHtml.includes('name="description"') && aboutHtml.includes('property="og:title"') && aboutHtml.includes('name="twitter:card"'));
assert(!aboutHtml.includes('http://localhost:3000'), 'About metadata must not publish a localhost origin');
const aboutJson = aboutHtml.match(/<script\b[^>]*id="about-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert(aboutJson, 'About structured data must be present in exported HTML');
const exportedAboutGraph = JSON.parse(aboutJson[1])['@graph'];
const aboutVisible = decode(aboutHtml.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const aboutFaq = exportedAboutGraph.find(item => item['@type'] === 'FAQPage');
assert.equal(aboutFaq.mainEntity.length, 5);
for (const question of aboutFaq.mainEntity) {
  assert(aboutVisible.includes(question.name), 'About schema question must also be visible');
  assert(aboutVisible.includes(question.acceptedAnswer.text), 'About schema answer must also be visible');
}
assert(aboutHtml.includes('aria-label="Breadcrumb"') && aboutHtml.includes('aria-current="page"'));
const aboutLinks = [...aboutHtml.matchAll(/href="(\/[^"#?]*)/g)].map(match => match[1]);
for (const href of new Set(aboutLinks.filter(href => href.endsWith('/')))) {
  assert(fs.existsSync(siteFile(href.slice(1), 'index.html')), 'About internal link must resolve: ' + href);
}
console.log('Passed exported About headings, metadata, visible FAQ/schema and internal-link checks.');
function checkServiceQuality(html) {
  const scene = html.match(/<figure class="service-scene[^"]*"[^>]*>([\s\S]*?)<\/figure>/)?.[1];
  assert(scene && !scene.includes('<button') && !scene.includes('Demo preview'));
  for (const [,src] of scene.matchAll(/<img[^>]*src="([^"]+)"/g)) assert(fs.existsSync(siteFile(src)));
  const standards = html.match(/<ul class="sw-standards">([\s\S]*?)<\/ul>/);
  assert(standards && standards[1].match(/<li>/g)?.length === 4, 'Each service should show four quality standards');
  assert(!html.includes('sw-foundations-panel'));
}
function checkDelivery(html) {
  const list = html.match(/<ol class="delivery-steps"[^>]*>([\s\S]*?)<\/ol>/)[1];
  const titles = [...list.matchAll(/<h3>(.*?)<\/h3>/g)].map(match => match[1]);
  assert.equal(titles.length, 5);
  assert.equal(titles[3], 'QA Testing');
  assert.equal(titles.filter(title => title === 'QA Testing').length, 1);
}
const softwareHtml = fs.readFileSync(siteFile('services/software-development/index.html'), 'utf8');
checkDelivery(aboutHtml);
checkDelivery(softwareHtml);
checkServiceQuality(softwareHtml);
assert.equal((softwareHtml.match(/<h1(?:\s|>)/g) || []).length, 1, 'Software page must have one H1');
assert(softwareHtml.includes('name="description"') && softwareHtml.includes('property="og:title"') && softwareHtml.includes('name="twitter:card"'));
assert(!softwareHtml.includes('http://localhost:3000'), 'Software metadata must not publish a localhost origin');
const softwareJson = softwareHtml.match(/<script\b[^>]*id="software-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert(softwareJson, 'Software structured data must be present in exported HTML');
const exportedSoftwareGraph = JSON.parse(softwareJson[1])['@graph'];
const softwareVisible = decode(softwareHtml.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
assert(softwareVisible.includes('Custom Software Development.'));
const exportedSoftwareService = exportedSoftwareGraph.find(item => item['@type'] === 'Service');
assert(softwareVisible.includes(exportedSoftwareService.description), 'Service description must also be visible');
const softwareFaq = exportedSoftwareGraph.find(item => item['@type'] === 'FAQPage');
assert.equal(softwareFaq.mainEntity.length, 6);
for (const question of softwareFaq.mainEntity) {
  assert(softwareVisible.includes(question.name), 'Software schema question must also be visible');
  assert(softwareVisible.includes(question.acceptedAnswer.text), 'Software schema answer must also be visible');
}
for (const match of softwareHtml.matchAll(/href="(\/[^"#?]*)/g)) {
  if (match[1].endsWith('/')) assert(fs.existsSync(siteFile(match[1].slice(1), 'index.html')), 'Software internal link must resolve: ' + match[1]);
}
for (const match of softwareHtml.matchAll(/src="(\/technology-logos\/[^"?]+)/g)) {
  assert(fs.existsSync(siteFile(match[1].slice(1))), 'Technology logo must exist: ' + match[1]);
}
for (const match of softwareHtml.matchAll(/href="#([^"?]+)/g)) {
  assert(softwareHtml.includes('id="' + match[1] + '"'), 'Software page anchor must exist: ' + match[1]);
}
console.log('Passed exported Software headings, metadata, visible service/FAQ schema, links and logo checks.');
for (const service of emptyServiceContent.serviceDetails) {
  const serviceHtml = fs.readFileSync(siteFile('services', service.slug, 'index.html'), 'utf8');
  checkDelivery(serviceHtml);
  checkServiceQuality(serviceHtml);
  assert.equal((serviceHtml.match(/<h1(?:\s|>)/g) || []).length, 1, service.name + ' must have one H1');
  assert(serviceHtml.includes('name="description"') && serviceHtml.includes('property="og:title"') && serviceHtml.includes('name="twitter:card"'));
  assert(!serviceHtml.includes('http://localhost:3000'));
  const script = serviceHtml.match(new RegExp('<script\\b[^>]*id="' + service.slug + '-structured-data"[^>]*>([\\s\\S]*?)<\\/script>'));
  assert(script, service.name + ' schema must be exported');
  const serviceGraph = JSON.parse(script[1])['@graph'];
  const text = decode(serviceHtml.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  assert(text.includes(service.heading.join(' ')), 'The service H1 must match its content');
  assert(text.includes(serviceGraph.find(item => item['@type'] === 'Service').description), 'Service schema description must be visible');
  const questions = serviceGraph.find(item => item['@type'] === 'FAQPage').mainEntity;
  assert.equal(questions.length, service.faqs.length);
  service.faqs.forEach(([label, answer], index) => {
    assert.equal(questions[index].name, label);
    assert.equal(questions[index].acceptedAnswer.text, answer);
  });
  for (const question of questions) {
    assert(text.includes(question.name), 'Service FAQ question must be visible: ' + service.slug);
    assert(text.includes(question.acceptedAnswer.text), 'Service FAQ answer must be visible: ' + service.slug);
  }
  assert(serviceHtml.includes('/contact/?service=' + service.slug), 'Service inquiry must carry the correct selection');
  for (const match of serviceHtml.matchAll(/href="(\/[^"#?]*)/g)) if (match[1].endsWith('/')) {
    assert(fs.existsSync(siteFile(match[1].slice(1), 'index.html')), 'Internal service link must resolve: ' + match[1]);
  }
  for (const match of serviceHtml.matchAll(/src="(\/technology-logos\/[^"?]+)/g)) {
    assert(fs.existsSync(siteFile(match[1].slice(1))), 'Service logo must exist: ' + match[1]);
  }
  for (const match of serviceHtml.matchAll(/href="#([^"?]+)/g)) assert(serviceHtml.includes('id="' + match[1] + '"'), 'Service anchor must exist');
}
const servicesHtml = fs.readFileSync(siteFile('services/index.html'), 'utf8');
assert.equal((servicesHtml.match(/<h1(?:\s|>)/g) || []).length, 1);
const servicesJson = servicesHtml.match(/<script\b[^>]*id="services-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert(servicesJson, 'Services overview schema must be exported');
const servicesGraph = JSON.parse(servicesJson[1])['@graph'];
const servicesCatalog = servicesHtml.match(/<section\b[^>]*id="service-catalog"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(servicesCatalog, 'Services catalog must be exported');
const serviceCards = Array.from(servicesCatalog.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g));
assert.equal(serviceCards.length, serviceContent.serviceCatalog.length, 'Show every service before filtering');
assert.equal(servicesGraph.filter(item => item['@type'] === 'Service').length, 8);
for (const {slug,name,description} of serviceContent.serviceCatalog) {
  const route = '/services/' + slug + '/';
  const card = serviceCards.find(match => match[1] === route);
  const service = servicesGraph.find(item => item['@type'] === 'Service' && item.name === name);
  assert(card && service && fs.existsSync(siteFile(route, 'index.html')), 'Missing service link or schema for ' + name);
  assert.equal(service.description, description);
  const visible = decode(card[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  assert(visible.includes(name) && visible.includes(description), 'Check catalog text for ' + name);
}
console.log('Passed all seven exported service pages and the Services overview: headings, schema, FAQs, links and assets.');
for (const page of ['services/index.html', 'contact/index.html', 'blog/index.html']) {
  const pageHtml = fs.readFileSync(siteFile(page), 'utf8');
  assert(pageHtml.includes('name="description"') && pageHtml.includes('property="og:title"'));
}
const robots = fs.readFileSync(siteFile('robots.txt'), 'utf8');
assert(robots.includes('User-Agent: OAI-SearchBot') && robots.includes('User-Agent: PerplexityBot'));
const llms = fs.readFileSync(siteFile('llms.txt'), 'utf8');
assert(llms.includes('Custom Software Development') && ['LabOrbis', 'Aamstar TradeFame', 'Workpaper', 'Shri Misri Solutions', 'SGNNL'].every(name => llms.includes(name)));
console.log('Passed exported homepage headings, metadata, matching FAQ/service schema, inner-page metadata and crawler resource checks.');

// Check every shared footer against the exported routes and the contact directory.
const footerTargets = new Set([
  '/', '/about/', '/portfolio/', '/blog/', '/careers/', '/contact/', '/privacy-policy/', '/terms/',
  '/services/', ...services.map(item => '/services/' + item.slug + '/'),
  '/industries/', ...industries.map(item => '/industries/' + item.slug + '/'),
  '/hire-developers/', '/#engagement', '/#process', '/#stack', '/#why-us', '/#faq',
]);
const sitePaths = new Set(sitemap.map(entry => new URL(entry.url).pathname));
for (const href of footerTargets) {
  const [route, fragment] = href.split('#');
  assert(sitePaths.has(route), 'Unknown footer route ' + route);
  if (fragment) assert.equal(html.split('id="' + fragment + '"').length - 1, 1, 'Invalid homepage target ' + href);
}
const contactPage = fs.readFileSync(siteFile('contact/index.html'), 'utf8');
assert(contactPage.includes('Send inquiry') && !contactPage.includes('Prepare inquiry'));
assert(!contactPage.includes('Open email app') && !contactPage.includes('SMTP_PASS'));
if (serverBuild) {
  const routes = JSON.parse(fs.readFileSync(path.join(output, 'server', 'pages-manifest.json'), 'utf8'));
  assert(routes['/api/careers'], 'The Node build must include application delivery');
  assert(routes['/api/inquiry'], 'The Node build must include the inquiry endpoint');
}
const contactDirectory = contactPage.match(/<address class="contact-directory">([\s\S]*?)<\/address>/)?.[1];
for (const scheme of ['mailto:', 'tel:']) {
  const href = contactDirectory?.match(new RegExp('href="(' + scheme + '[^"]+)"'))?.[1];
  assert(href, 'Missing contact destination for ' + scheme);
  footerTargets.add(href);
}
const careers = configured('lib/careers.ts');
const careerListing = fs.readFileSync(siteFile('careers/index.html'), 'utf8');
const applicationPaths = careers.vacancies.map(careers.applicationPath);
for (const role of careers.vacancies) {
  const route = careers.applicationPath(role);
  assert(careerListing.includes('href="' + route + '"') && careerListing.includes(role.title));
  const formPage = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  assert(!sitePaths.has(route) && !llms.includes(route) && /name="robots" content="noindex, follow"/.test(formPage));
  assert(formPage.includes('id="job-application"') && formPage.includes('name="resume"'));
  assert(formPage.includes('value="' + role.slug + '"') && !formPage.includes('CAREERS_TO'));
}
for (const route of [...sitePaths, ...applicationPaths]) {
  const page = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  const header = page.match(/<header\b[^>]*class="site-header"[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert(header?.includes('href="/careers/"'), 'Missing careers link on ' + route);
  assert(header?.includes('href="/hire-developers/"'), 'Missing header hiring link on ' + route);
  const footer = page.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)?.[1];
  assert(footer, 'Footer missing on ' + route);
  const links = Array.from(footer.matchAll(/<a\b[^>]*?href="([^"]*)"/g), match => match[1]);
  assert.deepEqual(new Set(links), footerTargets, 'Incorrect footer links on ' + route);
  assert.match(footer, /class="foot-action"[^>]*href="\/contact\/"/, 'Missing project action on ' + route);
}
console.log('Passed footer destinations, homepage anchors, email and phone checks on ' + (sitePaths.size + applicationPaths.length) + ' pages.');

const sliderHtml = fs.readFileSync(siteFile('index.html'), 'utf8').match(/id="work-track"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(!sliderHtml?.includes('work-progress'));
assert(sliderHtml, 'Homepage must contain the portfolio slider');
const projectContent = configured('lib/portfolio-content.ts');
const portfolioHtml = fs.readFileSync(siteFile('portfolio/index.html'), 'utf8');
const exportedMap = fs.readFileSync(siteFile('sitemap.xml'), 'utf8');
const {hiringRoles, hiringSkills, hirePath, hireInquiry, expertiseInquiry} = configured('lib/hiring.ts');
const {hiring} = configured('lib/hiring-content.ts');
const hireHtml = fs.readFileSync(siteFile(hirePath, 'index.html'), 'utf8');
const hireBody = decode(hireHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1].replace(/<script\b[\s\S]*?<\/script>/g, ''));
const hireText = hireBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const hireUrl = hireHtml.match(/rel="canonical" href="([^"]+)"/)[1];
const hireSchema = JSON.parse(hireHtml.match(/<script\b[^>]*id="hire-developers-structured-data"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
assert(hireUrl.endsWith(hirePath) && exportedMap.includes(hireUrl) && llms.includes(hireUrl));
assert.equal((hireBody.match(/<h1\b/g) || []).length, 1);
assert.equal(decode(hireHtml.match(/name="description" content="([^"]+)"/)[1]), hiring.seo.description);
assert(hireHtml.includes('<title>' + hiring.seo.title + ' | ' + config.companyName + '</title>'));
assert(hireText.includes(hiring.seo.summary));
assert.equal(hireSchema.find(item => item['@type'] === 'Service').url, hireUrl);
assert.deepEqual(hireSchema.find(item => item['@type'] === 'BreadcrumbList').itemListElement.map(item => item.name), ['Home', hiring.name]);
const hiringQuestions = hireSchema.find(item => item['@type'] === 'FAQPage').mainEntity;
assert.equal(hiringQuestions.length, hiring.faqs.length);
for (const question of hiringQuestions) {
  assert(hireText.includes(question.name) && hireText.includes(question.acceptedAnswer.text));
}
assert.equal(hireInquiry, '/hire-developers/inquiry/');
for (const [page, primary, secondary] of [
  [portfolioHtml, '/contact/', '/#process'],
  [hireHtml, hireInquiry, '/about/'],
]) {
  const panel = page.match(/<section class="sw-section sw-inquiry"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(panel?.includes('What to include'), 'Missing inquiry checklist for ' + primary);
  assert.equal((panel.match(/<li>/g) || []).length, 4);
  assert.deepEqual(Array.from(panel.matchAll(/<a\b[^>]*href="([^"]*)"/g), m => m[1]), [primary, secondary]);
}
assert(hireBody.includes('href="' + hireInquiry + '"') && contactPage.includes('href="' + hireInquiry + '"'));
assert(contactPage.includes('id="project-inquiry"') && !contactPage.includes('<option>' + hiring.name + '</option>'));
const hiringPage = fs.readFileSync(siteFile(hireInquiry, 'index.html'), 'utf8');
const formUrl = hiringPage.match(/rel="canonical" href="([^"]+)"/)[1];
assert(formUrl.endsWith(hireInquiry) && exportedMap.includes(formUrl) && llms.includes(formUrl));
const hiringForm = hiringPage.match(/<form\b[^>]*id="hiring-inquiry"[\s\S]*?<\/form>/)?.[0];
assert(hiringForm?.includes('Send inquiry') && hiringForm.includes('href="/privacy-policy/"'));
assert(!hiringForm.includes('Choose a service') && !hiringPage.includes('SMTP_PASS'));
for (const field of ['name', 'email', 'phone', 'phoneCountry', 'expertise', 'teamSize', 'engagement', 'preferredStart', 'project']) {
  assert(hiringForm.includes('name="' + field + '"'), 'Missing hiring field ' + field);
}
assert(html.match(/id="developers"[\s\S]*?<\/section>/)?.[0].includes('href="' + hirePath + '"'));
for (const role of hiringRoles) {
  assert(hireText.includes(role.title) && hireBody.includes('href="' + expertiseInquiry(role.title) + '"'));
  for (const tool of role.tools) assert(hireBody.includes('src="' + technologyLookup.get(tool) + '"'), 'Missing logo for ' + tool);
}
for (const skill of hiringSkills) assert(decode(html).includes('href="' + expertiseInquiry(skill) + '"'));
for (const [, href] of hireBody.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
  if (href.startsWith('#')) assert(hireBody.includes('id="' + href.slice(1) + '"'));
  else assert(sitePaths.has(href.split('?')[0]), 'Unknown hiring page link ' + href);
}
console.log('Passed developer hiring content, links, schema, metadata and expertise checks.');
const {policies} = configured('lib/legal-content.ts');
assert(/<form\b[^>]*class="contact-form"[\s\S]*?href="\/privacy-policy\/"[\s\S]*?<\/form>/.test(contactPage));
for (const [slug, policy] of Object.entries(policies)) {
  const document = fs.readFileSync(siteFile(slug, 'index.html'), 'utf8');
  const main = document.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert(main && !/draft notice|starter website/i.test(main));
  assert.equal((main.match(/<h1\b/g) || []).length, 1);
  assert(document.includes('<title>' + policy.title + ' | ' + config.companyName + '</title>'));
  assert.equal(decode(document.match(/name="description" content="([^"]+)"/)[1]), policy.description);
  const graph = JSON.parse(main.match(/<script\b[^>]*id="policy-structured-data"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  const item = graph.find(node => node['@type'] === 'WebPage');
  assert.equal(item.name, policy.title);
  assert.equal(item.dateModified, policy.updated);
  assert(main.includes('<time dateTime="' + policy.updated + '"') || main.includes('<time datetime="' + policy.updated + '"'));
  assert(item.url.endsWith('/' + slug + '/') && exportedMap.includes(item.url) && llms.includes(item.url));
  assert(document.includes('rel="canonical" href="' + item.url + '"'));
  assert(main.includes('href="/' + (slug === 'terms' ? 'privacy-policy' : 'terms') + '/"'));
  for (const id of [...policy.sections.map(section => section.id), 'contact']) {
    assert(main.includes('href="#' + id + '"') && main.includes('id="' + id + '"'), slug + ' missing section ' + id);
  }
  for (const scheme of ['mailto:', 'tel:']) {
    const href = main.match(new RegExp('href="(' + scheme + '[^"?]+)'))?.[1];
    assert(footerTargets.has(href), 'Contact details must match on ' + slug);
  }
}
console.log('Passed policy content, contact, navigation and metadata checks.');
const directory = fs.readFileSync(siteFile('industries/index.html'), 'utf8');
const industriesJson = directory.match(/<script\b[^>]*id="industries-structured-data"[^>]*>([\s\S]*?)<\/script>/);
assert(industriesJson, 'Industries overview schema must be exported');
const directoryGraph = JSON.parse(industriesJson[1])['@graph'];
const listing = directoryGraph.find(node => node['@type'] === 'ItemList');
const collection = directoryGraph.find(node => node['@type'] === 'CollectionPage');
assert.equal(collection.mainEntity['@id'], listing['@id']);
assert.equal((directory.match(/<h1(?:\s|>)/g) || []).length, 1);
assert.equal(decode(directory.match(/name="description" content="([^"]+)"/)[1]), collection.description);
const catalog = directory.match(/<section[^>]+id="industries-list"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(catalog, 'Industry cards must be visible in the page body');
const industryPages = configured('lib/content.ts').industries;
assert.equal(listing.numberOfItems, industryPages.length);
assert.equal(listing.itemListElement.length, industryPages.length);
for (const [index, {title, slug, description}] of industryPages.entries()) {
  const route = '/industries/' + slug + '/';
  const item = listing.itemListElement[index];
  assert.equal(item.position, index + 1);
  assert.equal(item.name, title);
  assert.equal(item.description, description);
  assert.equal(new URL(item.url, config.siteUrl).pathname, route);
  const card = Array.from(catalog.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)).find(match => match[1] === route);
  assert(card && decode(card[2]).includes(title) && decode(card[2]).includes(description), 'Missing industry card for ' + title);
  const detail = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  const guide = articles.posts.find(post => post.industry === slug);
  assert(guide, 'Missing industry guide for ' + title);
  assert(detail.includes('href="' + articles.articlePath(guide) + '"'), 'Missing guide link on ' + route);
  assert(!detail.includes('id="industry-process"') && !detail.includes('class="delivery-steps"'), 'Unexpected process on ' + route);
  assert(detail.includes('class="sector-flow"') && detail.includes('id="' + slug + '-faq"'));
  assert(llms.includes('(' + item.url + ')'));
  if (collection.url) assert(exportedMap.includes('<loc>' + item.url + '</loc>'));
}
console.log('Passed industry listing, structured data, discovery links and detail page checks.');
const projectTitles = new Set();
const descriptions = new Set();
for (const project of projectContent.projects) {
  const route = projectContent.projectPath(project);
  const html = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  assert(sliderHtml.includes('href="' + route + '"'), 'Missing homepage project link ' + route);
  assert(portfolioHtml.includes('href="' + route + '"'), 'Missing portfolio link ' + route);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical && new URL(canonical).pathname === route, 'Invalid canonical for ' + route);
  assert(exportedMap.includes('<loc>' + canonical + '</loc>') && llms.includes('(' + canonical + ')'));
  const title = decode(html.match(/<title>(.*?)<\/title>/)[1]);
  assert(title.includes(project.title));
  projectTitles.add(title);
  assert(decode(html).includes('name="description" content="' + project.description + '"'));
  descriptions.add(project.description);
  const imagePath = '/portfolio/' + project.image + '.webp';
  const imageUrl = new URL(imagePath, canonical).href;
  assert(fs.existsSync(siteFile(imagePath)));
  assert(html.includes('property="og:image" content="' + imageUrl + '"'));
  assert(html.includes('name="twitter:image" content="' + imageUrl + '"'));
  assert(html.includes('href="https://' + project.domain + '"'));
  for (const [link] of html.matchAll(/<a\s[^>]*href="(?:https?:)?\/\/[^"]+"[^>]*>/g)) {
    assert(link.includes('target="_blank"') && link.includes('rel="noopener noreferrer"'), link);
  }
  const graph = JSON.parse(html.match(/<script[^>]*id="project-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  const work = graph.find(item => item['@type'] === 'CreativeWork');
  assert.equal(work.url, canonical);
  assert.equal(work.image, imageUrl);
  assert.equal(graph.find(item => item['@type'] === 'BreadcrumbList').itemListElement[2].item, canonical);
  const visible = decode(html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' '));
  assert(visible.includes(work.description) && visible.includes(work.name));
  const related = html.match(/id="related-projects"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(related && !related.includes('work-progress') && related.includes('Related projects'), 'Missing project carousel ' + route);
  const links = [...related.matchAll(/href="(\/portfolio\/[^"]+\/)"/g)].map(match => match[1]);
  assert.deepEqual(links.sort(), Array.from(projectContent.projects, projectContent.projectPath).filter(url => url !== route).sort());
  assert(!html.includes('Tech Stack'), 'Unexpected tech stack on ' + route);
  for (const text of [project.documentTitle, project.overview, ...project.facts.flat(),
    ...project.paragraphs, ...project.features]) {
    assert(visible.replace(/\s+/g, ' ').includes(text.trim()), 'Missing project content: ' + text);
  }
}
assert.equal(projectTitles.size, 5);
assert.equal(descriptions.size, 5);
console.log('Passed all five static project pages, metadata, social images, structured data and discovery links.');

const listings = archivePages.map(page => {
  const route = archive.archivePath(page);
  const listing = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  const canonical = listing.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical?.endsWith(route) && exportedMap.includes(canonical), 'Missing blog page ' + route);
  assert.equal((listing.match(/<h1\b/g) || []).length, 1);
  const graph = JSON.parse(listing.match(/id="blog-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(entry => entry['@type'] === 'CollectionPage').url, canonical);
  const items = graph.find(entry => entry['@type'] === 'ItemList').itemListElement;
  const expected = Array.from(archive.pageItems(articles.posts, page), articles.articlePath);
  assert.deepEqual(items.map(entry => new URL(entry.url).pathname), expected);
  assert.equal((listing.match(/class="journal-entry"/g) || []).length, expected.length);
  for (const adjacent of [page - 1, page + 1]) {
    if (archivePages.includes(adjacent)) assert(listing.includes('href="' + archive.archivePath(adjacent) + '"'));
  }
  return listing;
});
const fixture = Array.from({length: 2 * archive.articlesPerPage + 1}, (_, i) => ({
  ...articles.articleCard(articles.posts[0]), title:'Guide ' + i, category:i % 2 ? 'Design' : 'Software',
}));
assert.equal(archive.pageItems(fixture, 3).length, 1);
assert.equal(archive.filterArticles(fixture, 'Software', 'GUIDE ' + (fixture.length - 1)).length, 1);
assert.equal(archive.filterArticles(fixture, 'Design', 'GUIDE ' + (fixture.length - 1)).length, 0);
for (const service of serviceContent.serviceCatalog) {
  const guide = articles.posts.find(post => !post.industry && post.service.slug === service.slug);
  assert(guide, 'Missing guide for ' + service.slug);
  const serviceHtml = fs.readFileSync(siteFile('services', service.slug, 'index.html'), 'utf8');
  assert(serviceHtml.includes('href="' + articles.articlePath(guide) + '"'), 'Missing guide link on ' + service.slug);
}
for (const [index, post] of articles.posts.entries()) {
  const route = articles.articlePath(post);
  const photo = articles.articlePhoto(post);
  const blog = listings[Math.floor(index / archive.articlesPerPage)];
  for (const listing of index < 3 ? [html, blog] : [blog]) {
    const guide = listing.match(/id="insights"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(guide?.includes('href="' + route + '"') && guide.includes(photo), 'Missing article card ' + route);
  }
  for (const width of [640, 1440]) {
    const bytes = fs.readFileSync(siteFile(articles.articlePhoto(post, width)));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
  const page = fs.readFileSync(siteFile(route, 'index.html'), 'utf8');
  assert.equal((page.match(/<h1\b/g) || []).length, 1);
  const canonical = page.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical?.endsWith(route) && exportedMap.includes(canonical) && llms.includes(canonical));
  const image = new URL(photo, canonical).href;
  assert(page.includes('property="og:image" content="' + image + '"'));
  const graph = JSON.parse(page.match(/id="article-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  const article = graph.find(item => item['@type'] === 'BlogPosting');
  assert.equal(article.url, canonical);
  assert.equal(article.image, image);
  assert.equal(article.headline, post.title);
  const servicePath = '/services/' + post.service.slug + '/';
  const topics = Array.isArray(article.about) ? article.about : [article.about];
  assert(topics.some(topic => topic.url === new URL(servicePath, canonical).href));
  if (post.industry) {
    const industryPath = '/industries/' + post.industry + '/';
    assert(industries.some(item => item.slug === post.industry), 'Unknown industry for ' + route);
    const industryLink = page.match(/<a\b[^>]*class="[^"]*guide-industry[^"]*"[^>]*>/)?.[0];
    assert(industryLink?.includes('href="' + industryPath + '"'), 'Missing industry link on ' + route);
    assert(topics.some(topic => topic.url === new URL(industryPath, canonical).href), 'Missing industry schema on ' + route);
  }
  assert(serviceContent.serviceCatalog.some(service => service.slug === post.service.slug));
  assert(page.includes('href="' + servicePath + '"'), 'Missing service link on ' + route);
  assert(post.photo.credit.trim() && post.photo.url.startsWith('https://'), 'Missing photo source in article data for ' + route);
  const hero = page.match(/<div class="guide-hero">([\s\S]*?)<\/header>/)?.[1];
  assert(hero?.includes('src="' + photo + '"') && decode(hero).includes('alt="' + post.photo.alt + '"'), 'Missing hero image or alt text on ' + route);
  assert(!hero.includes('Photo by ') && !hero.includes(post.photo.url), 'Unexpected photo credit overlay on ' + route);
  for (const slug of post.related ?? []) {
    assert(slug !== post.slug && articles.posts.some(item => item.slug === slug), 'Invalid related article ' + slug);
  }
  assert.equal(article.dateModified, post.updated);
  assert.equal(article.hasPart.length, post.sections.length);
  assert(page.includes('<time dateTime="' + post.updated + '"') || page.includes('<time datetime="' + post.updated + '"'));
  for (const other of articles.relatedPosts(post)) {
    assert.notEqual(other.slug, post.slug);
    assert(page.includes('href="' + articles.articlePath(other) + '"'));
  }
  for (const section of post.sections) {
    if (section.reference) {
      assert(article.citation.includes(section.reference.href) && decode(page).includes('href="' + section.reference.href + '"'));
    }
    assert(page.includes('href="#' + section.id + '"') && page.includes('id="' + section.id + '"'));
    assert(decode(page).includes(section.title));
  }
}
console.log('Passed blog archive pagination, topic filters, article links, photos, guide sections, metadata and structured data.');
