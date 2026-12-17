// Run after next build or next build:static. Parse the emitted HTML without executing scripts.
const fs = require('node:fs');
const path = require('node:path');
const {parse} = require('next/dist/compiled/node-html-parser');
const sharp = require('sharp');
const build = path.resolve(process.argv[2] || '.next');
const server = fs.existsSync(path.join(build, 'server/app/index.html'));
const dir = server ? path.join(build, 'server/app') : build;
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const resource = file => read(server ? file + '.body' : file);
const sitemap = resource('sitemap.xml');
const robots = resource('robots.txt');
const llms = resource('llms.txt');
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => new URL(m[1]));
if (!urls.length) throw Error('Empty sitemap');
const origin = urls[0].origin;
const paths = new Set(urls.map(u => u.pathname));
const report = [];
const ids = new Map();
const internal = [];
const external = new Set();
const assets = new Set();
const social = new Map();
const errors = [];
if (origin === 'https://www.orbisnest.com') errors.push('The www host redirects. Set NEXT_PUBLIC_SITE_URL to https://orbisnest.com and rebuild.');
const clean = text => text.replace(/\s+/g,' ').trim();
const unique = (list, label) => {
  const seen = new Set();
  for (const item of list) {
    if (seen.has(item)) errors.push('Duplicate ' + label + ' ' + item);
    seen.add(item);
  }
};
if (!robots.includes('Sitemap: ' + origin + '/sitemap.xml')) errors.push('Missing robots sitemap');
for (const bot of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot']) {
  const block = robots.split(/\r?\n\r?\n/).find(entry => entry.startsWith('User-Agent: ' + bot + '\n'));
  if (!block?.includes('Allow: /\n') || !block.includes('Disallow: /api/')) errors.push('Check rules for ' + bot);
}
unique(urls.map(url => url.pathname), 'sitemap entry');
const files = fs.readdirSync(dir, {recursive: true}).map(file => file.replace(/\\/g,'/'))
  .filter(file => file.endsWith('.html') && !/^(?:_|404(?:\.|\/)|500(?:\.|\/))/.test(file));
const applicationPaths = new Set();
for (const file of files) {
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '/');
  if (/^\/careers\/apply\/[a-z0-9-]+\/$/.test(route)) {
    if (paths.has(route) || llms.includes('(' + origin + route + ')')) errors.push('Application in search resources ' + route);
    applicationPaths.add(route);
    paths.add(route);
    urls.push(new URL(route, origin));
  } else if (!paths.has(route)) errors.push('HTML page outside sitemap ' + route);
}
for (const url of urls) {
  const route = url.pathname;
  const check = (ok, message) => { if (!ok) errors.push(route + ' ' + message); };
  check(url.protocol === 'https:' && url.origin === origin && url.href === origin + route && /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(route), 'noncanonical URL');
  if (!applicationPaths.has(route)) check(llms.includes('(' + url.href + ')'), 'missing from llms.txt');
  const file = server && route !== '/' ? route.slice(1,-1) + '.html' : route.slice(1) + 'index.html';
  const raw = read(file);
  const doc = parse(raw);
  const all = selector => doc.querySelectorAll(selector);
  const one = selector => {
    const list = all(selector);
    check(list.length === 1, selector + ' count ' + list.length);
    return list[0];
  };
  const tag = name => one('head meta[' + (name.startsWith('og:') ? 'property' : 'name') + '="' + name + '"]')?.getAttribute('content') || '';
  const title = clean(one('head title')?.text || '');
  const description = tag('description');
  const canonical = one('head link[rel="canonical"]')?.getAttribute('href');
  check(title && description && !/orbisnexa|undefined|localhost/i.test(title + description), 'invalid metadata');
  check(canonical === url.href && tag('og:url') === canonical, 'wrong canonical');
  if (applicationPaths.has(route)) {
    check(tag('robots') === 'noindex, follow' && tag('googlebot').includes('noindex'), 'application indexing');
    check(!!one('form#job-application input[type=file]'), 'resume upload');
  } else check(tag('robots') === 'index, follow' && tag('googlebot').includes('max-image-preview:large') && !tag('googlebot').includes('noindex'), 'indexing');
  check(tag('viewport').includes('device-width') && one('html')?.getAttribute('lang') === 'en', 'language or viewport');
  check(tag('og:title') === title && tag('twitter:title') === title, 'social title');
  check(tag('og:description') === description && tag('twitter:description') === description, 'social description');
  check(tag('twitter:card') === 'summary_large_image' && tag('og:site_name') && tag('og:locale'), 'social metadata');
  const image = tag('og:image');
  check(image.startsWith(origin + '/') && tag('twitter:image') === image && tag('og:image:alt') && tag('twitter:image:alt'), 'social image or alt');
  social.set(new URL(image,url).pathname, [+tag('og:image:width'), +tag('og:image:height')]);
  const main = one('main');
  const h1 = clean(one('h1')?.structuredText || '');
  check(h1 && main?.querySelector('h1'), 'no main heading');
  const headings = all('h1,h2,h3,h4,h5,h6');
  let level = 0;
  for (const heading of headings) {
    const depth = +heading.tagName[1];
    check(depth <= level + 1 && clean(heading.text), 'empty or skipped level ' + heading.tagName + ' ' + heading.text.slice(0,55));
    level = depth;
  }
  const anchors = all('[id]').map(el => el.id);
  unique(anchors, 'id on ' + route);
  ids.set(route,new Set(anchors));
  const links = new Set();
  for (const anchor of all('a')) {
    const href = anchor.getAttribute('href');
    check(href && href !== '#' && !href.startsWith('javascript:'), 'empty link');
    check(clean(anchor.text) || anchor.getAttribute('aria-label') || anchor.getAttribute('aria-labelledby') || anchor.querySelector('img[alt]')?.getAttribute('alt'), 'unnamed link ' + href);
    if (/^(mailto:|tel:)/.test(href)) continue;
    const to = new URL(href,url);
    if (to.origin !== origin) {
      check(to.protocol === 'https:' && anchor.getAttribute('target') === '_blank' && anchor.getAttribute('rel')?.includes('noopener'), 'external link ' + href);
      external.add(to.href);
    } else {
      internal.push([route, to.pathname, decodeURIComponent(to.hash.slice(1))]);
      if (route !== to.pathname) links.add(to.pathname);
    }
  }
  for (const link of all('link[rel="preload"][as="font"]')) {
    const font = link.getAttribute('href') || '';
    check(link.hasAttribute('crossorigin') || link.hasAttribute('crossOrigin'), 'missing font CORS ' + font);
    if (font.startsWith('/')) assets.add(font);
  }
  if (route === '/') {
    const hero = all('#hero-panel img')[0];
    check(hero && hero.getAttribute('loading') !== 'lazy' &&
      (hero.getAttribute('fetchPriority') || hero.getAttribute('fetchpriority')) === 'high',
      'first hero image should load at high priority');
    check(!raw.includes('the first hour of every Monday') && !raw.includes('They even kept our colour codes'),
      'unapproved client quote');
  }
  for (const img of all('img')) {
    const src = img.getAttribute('src');
    check(src && img.hasAttribute('alt') && +img.getAttribute('width') && +img.getAttribute('height'), 'image markup ' + src);
    assets.add(src);
    const srcSet = img.getAttribute('srcSet') || img.getAttribute('srcset');
    if (srcSet) for (const candidate of srcSet.split(',')) assets.add(candidate.trim().split(/\s+/)[0]);
  }
  const graph = all('script[type="application/ld+json"]').flatMap(script => {
    const data = JSON.parse(script.rawText);
    check(data['@context'] === 'https://schema.org', 'invalid JSON-LD context');
    return data['@graph'] || [data];
  });
  const entity = name => graph.find(node => node['@type'] === name);
  const org = entity('Organization');
  check(org?.url === origin + '/' && org?.address?.addressCountry && org.telephone && org.email && entity('WebSite'), 'organization');
  check(graph.some(node => node.url === canonical && ['WebPage','CollectionPage','ContactPage','AboutPage','BlogPosting'].includes(node['@type'])), 'page entity');
  unique(graph.map(node=>node['@id']).filter(Boolean), 'schema ID on ' + route);
  for (const node of graph) {
    if (node['@type'] === 'Service') check(node.provider['@id'] === org?.['@id'] && paths.has(new URL(node.url).pathname), 'service identity');
  }
  if (route !== '/') {
    const crumbs = entity('BreadcrumbList')?.itemListElement;
    check(crumbs?.at(-1).item === canonical && crumbs.every((c,i)=>c.position === i+1 && paths.has(new URL(c.item).pathname)), 'breadcrumbs');
  }
  if (/^\/(services|industries)\/[^/]+\/$|^\/hire-developers\/$/.test(route)) check(entity('Service')?.url === canonical, 'missing service');
  if (/^\/blog\/[^/]+\/$/.test(route)) {
    const post = entity('BlogPosting');
    check(tag('og:type') === 'article' && post?.headline === h1 && post.author['@id'] === org?.['@id'] && post.dateModified && post.image === image, 'article metadata');
  }
  if (/^\/portfolio\/[^/]+\/$/.test(route)) check(entity('CreativeWork')?.url === canonical, 'missing work');
  if (oneOfForms(route)) check(entity('ContactPage'), 'contact data');
  main.querySelectorAll('script,style,svg,noscript').forEach(el => el.remove());
  const visible = clean(main.structuredText);
  // Inspect public copy and metadata without flagging legitimate lab samples or form instructions.
  const labels = all('[alt],[placeholder],[aria-label]').flatMap(el =>
    ['alt','placeholder','aria-label'].map(key => el.getAttribute(key)).filter(Boolean));
  const content = [title, description, visible, ...labels, JSON.stringify(graph)].join('\n');
  const filler = content.match(/\b(?:lorem ipsum|dolor sit amet|dummy (?:text|content)|placeholder (?:text|content)|sample testimonial|fictional examples|coming soon|under construction|TBD|your company name|you@company\.com|lab-name\.laborbis\.in|example\.(?:com|org|net))\b/i);
  if (filler) errors.push(route + ' possible placeholder: ' + filler[0]);
  const faq = entity('FAQPage')?.mainEntity || [];
  for (const item of faq) {
    check(visible.includes(clean(item.name)) && visible.includes(clean(item.acceptedAnswer.text)), 'FAQ copy ' + item.name);
  }
  const initialImages = all('img').filter(img => img.getAttribute('loading') !== 'lazy');
  report.push({route,title,description,h1,canonical,image,
    htmlBytes: Buffer.byteLength(raw), eagerImages: initialImages.length,
    highPriorityImages: initialImages.filter(img => (img.getAttribute('fetchPriority') || img.getAttribute('fetchpriority')) === 'high').length,
    types:[...new Set(graph.map(n=>n['@type']))],
    headings:headings.map(h=>h.tagName),words:visible.split(' ').length,faq:faq.length,links:[...links]});
}
function oneOfForms(route) {return route === '/contact/' || route === '/hire-developers/inquiry/';}
for (const field of ['title','description','h1','canonical']) unique(report.map(row => row[field]), field);
for (const [from,to,hash] of internal) {
  if (!paths.has(to) || hash && !ids.get(to)?.has(hash)) errors.push(from + ' broken link ' + to + (hash ? '#' + hash : ''));
}
const depth = new Map([['/',0]]);
const index = new Map(report.map(row=>[row.route,row]));
for (const [route,distance] of depth) for (const next of index.get(route)?.links || []) {
  if (!depth.has(next)) depth.set(next, distance+1);
}
for (const row of report) {
  row.depth = depth.get(row.route);
  if (row.depth === undefined) errors.push('Orphan page ' + row.route);
}
const asset = src => path.join(server ? path.resolve('public') : build,src);
for (const src of assets) if (!fs.existsSync(asset(src))) errors.push('Missing ' + src);
async function finish() {
  for (const [src,[width,height]] of social) {
    const actual = await sharp(asset(src)).metadata();
    if (width !== actual.width || height !== actual.height) errors.push('Social preview dimensions ' + src);
  }
  const summary = {pages: report.length, internalLinks: internal.length, externalDestinations: external.size,
    assets: assets.size, socialImages: social.size, faqAnswers:report.reduce((sum,r)=>sum+r.faq,0),
    maximumDepth: Math.max(...depth.values()), issues: errors.length};
  console.log(summary);
  if (process.argv[3]) fs.writeFileSync(process.argv[3],JSON.stringify({summary,report,errors},null,2)+'\n');
  if (errors.length) { console.error(errors.slice(0,20).join('\n')); process.exitCode = 1; }
}
finish().catch(error => { console.error(error);process.exitCode=1; });
