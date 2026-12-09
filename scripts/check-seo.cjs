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
assert.equal(sitemap.length, 25);
assert.equal(new Set(sitemap.map(entry => entry.url)).size, 25);
assert(sitemap.every(entry => entry.url.startsWith('https://seo-example.invalid/')));
assert.equal(empty('app/sitemap.ts').default().length, 0);
assert.equal(configured('app/robots.ts').default().sitemap, 'https://seo-example.invalid/sitemap.xml');
assert(configured('lib/home-content.ts').homepageSeo.summary.includes('Ahmedabad, India, United Arab Emirates'));
const seo = configured('lib/seo.ts');
const metadata = seo.pageMetadata('Services', 'Service description', '/services/');
assert.equal(metadata.alternates.canonical, 'https://seo-example.invalid/services/');
assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
assert.equal(metadata.openGraph.images[0].url, 'https://seo-example.invalid/social-preview.png');
assert.equal(metadata.twitter.images[0], metadata.openGraph.images[0].url);
const graph = seo.homepageStructuredData()['@graph'];
assert.equal(graph.filter(item => item['@type'] === 'Service').length, 8);
assert.equal(graph.find(item => item['@type'] === 'Organization').areaServed.length, 3);
assert(!JSON.stringify(graph).match(/aggregateRating|reviewCount|foundingDate|streetAddress/));
for (const value of ['ftp://seo-example.invalid', 'https://seo-example.invalid/subfolder', 'https://user:pass@seo-example.invalid']) {
  assert.throws(() => sourceModules({NEXT_PUBLIC_SITE_URL: value})('lib/site-config.ts'));
}
const hostile = {content: '</script><script>example</script>'};
const serialized = seo.serializeJsonLd(hostile);
assert(!serialized.includes('<'));
assert.deepEqual(JSON.parse(serialized), hostile);
console.log('Passed dynamic SEO configuration, URL, service-area and JSON-LD safety checks.');

const output = path.resolve(root, process.argv[2] || 'out');
const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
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
for (const page of ['services/index.html', 'contact/index.html', 'blog/index.html']) {
  const pageHtml = fs.readFileSync(path.join(output, page), 'utf8');
  assert(pageHtml.includes('name="description"') && pageHtml.includes('property="og:title"'));
}
const robots = fs.readFileSync(path.join(output, 'robots.txt'), 'utf8');
assert(robots.includes('User-Agent: OAI-SearchBot') && robots.includes('User-Agent: PerplexityBot'));
const llms = fs.readFileSync(path.join(output, 'llms.txt'), 'utf8');
assert(llms.includes('Custom Software Development') && llms.includes('not completed client case studies'));
console.log('Passed exported homepage headings, metadata, matching FAQ/service schema, inner-page metadata and crawler resource checks.');
