# OrbisNest Technologies SEO audit

17 December 2026 · [Page-by-page metadata, schema and search intent](./seo-pages.md)

The [careers SEO check](./careers-seo-audit.md) covers the three subsequent additions and updates the production build count to 50 pages, including two application forms excluded from indexing.

## Release assessment

**Both local builds passed the HTML audit. Public indexing depends on resolving the domain issue.** Both orbisnest.com and www.orbisnest.com returned ENOTFOUND during repeated network checks. The public homepage, sitemap and robots file could not be retrieved. Other public domains responded. This establishes a reachability problem from the test environment. It does not establish whether registration, delegation, host configuration or DNS propagation is the underlying cause.

I retained the existing canonical origin `https://www.orbisnest.com`. The changes are in the source workspace. No deployment, DNS change, submission to a search engine, or change to a live account was made.

## Coverage and results

| Check | Result |
| --- | --- |
| Pages | 47 indexable URLs in the XML sitemap, HTML build and text directory. Both Next.js and static exports produced identical audit inventories. |
| Page groups | 7 company, hiring, inquiry and policy pages, 9 services pages, 6 industry pages, 6 portfolio pages and 19 blog pages including all 16 articles. |
| Search metadata | 47 unique titles, 47 unique descriptions, 47 unique H1s and self-referencing HTTPS canonicals. Each was present in the initial HTML. |
| Navigation | 3,308 internal link occurrences checked, including fragment targets. No broken internal links, duplicate element IDs or orphan pages. |
| Click depth | 31 destinations one link from home, 14 two links away, one three links away. The counts include the header and footer. |
| Images | 118 distinct local image source paths and 22 social previews checked. The previews match the declared pixel sizes. Every HTML image has an alt attribute, width and height. |
| External destinations | 45 unique URLs. 29 returned HTTP 200 after redirects. Unsplash restricted automated header requests to 16 photo credits, so each photo page was checked separately and resolved by title. |
| Content and markup | All 88 marked-up FAQ answers across 17 pages matched the visible copy. Heading levels proceed from H1 to H2 and H3. The current material does not need a fourth level. |
| Accessibility | 94 Chrome page and viewport checks at 390 and 1366 pixels. No horizontal overflow, failed loaded images or unnamed buttons and links were detected. The axe-core 4.10.3 rules for WCAG 2.0/2.1 A and AA plus best practices reported zero violations on the final scans. |
| Delivery | A local TLS mail server accepted project and developer inquiries. A simulated rejection preserved user input. Legacy hiring links kept the chosen skill. No messages went to the live inbox. |

### What changed

**Search titles and content.** Retained established, readable slugs, including older articles with existing links. Updated generic service descriptions with actual tasks, handoffs and decision points. Gave blog archive pages distinct headings, descriptions and titles based on the topics on each page. Shortened long search titles without truncating them mid-phrase. The generated titles range from 37 to 60 characters and descriptions from 133 to 160 characters. These are editorial choices. Search engines may display different titles and snippets.

**Trust and experience.** The source marked project totals, client counts, years and satisfaction figures as sample values. The original card layout now reports counts from the actual catalog. The homepage currently uses illustrative quotes without a visible label. Replace them with approved client feedback before publishing. The slider marks quote text with `data-nosnippet` and excludes it from review structured data. No review scores, prices, invented authors, launch dates or credentials were added. Guides retain their named publisher, visible update date, worked examples and references. The OpenAI evaluation citation points to its current documentation URL. Where a publication date is unknown, only the recorded modification date is supplied.

**Internal linking.** Added links from the homepage to LabOrbis and Workpaper, from services to useful industry examples, and from each portfolio case to a specific guide with a return link. LabOrbis links to healthcare solutions. Website development links to the exporter catalogue, and custom software links to the laboratory platform. All eight services link to their relevant guides, all five industry guides link to their industry, and numeric blog pages remain crawlable without using the search controls. Existing inquiry actions still work. The custom software page now selects the correct service on the contact form.

**Regional targeting.** Ahmedabad, Gujarat, India is the only documented office. The company graph shares the public postal address, telephone, contact page and public email across routes. Market settings use Ahmedabad and India by default. International visitors can see the Australian Workpaper example and information about meeting hours, handover and time zone overlap. No unconfirmed foreign offices or country-specific pages were created. English is the only actual language version, so there are no artificial translation alternates. Add reciprocal language or regional links only when genuine local versions exist, following [Google’s international guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).

**Image and accessibility work.** The repeated 599,605-byte logo now uses a 27,238-byte WebP rendition, a 95.5% reduction in the asset size. The original remains available. Responsive portfolio and hero sources and 320-pixel article thumbnails reduce transfers. All 16 blog listing cards now reserve space using image dimensions. Priority hints favour the main image, with lower priority or lazy loading for supporting images. The shared project image helper corrects the SGNNL dimensions. Decorative images retain empty alt text. I corrected text contrast and skip-link focus and removed unnecessary nested sidebar landmarks. Automated checks cannot certify full accessibility. A keyboard and screen reader review of menus, forms, sliders and error recovery remains useful.

## Canonicals, redirects and discovery

| Request | Local server result |
| --- | --- |
| `/index.html` | 301 to `/` |
| `/services/web-development/index.html` | 301 to `/services/web-development/` under the general nested index rule |
| `/blog/page/1/` | 301 to `/blog/` |
| `/contact/?service=hire-developers&expertise=Laravel` | 301 to the dedicated hiring form with the query preserved. The canonical omits the query. |
| `/services` | Next.js 308 to `/services/` |
| Unknown top-level page, invalid article child and out-of-range archive | All returned 404 with noindex |

Both 301 and 308 are [permanent redirects for Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects). Use the Node deployment for built-in redirects and SMTP. A static deployment needs equivalent host rules and a proxy for `/api/inquiry/`. Keep useful form and filter parameters functional while canonicalising the corresponding pages to the clean path. The sitemap lists only canonical routes and supplies modification dates for the 16 articles and two policy pages with recorded edit dates.

## Structured data and social cards

| Schema type | Coverage |
| --- | --- |
| Organization and WebSite | All 47 pages use the same entity IDs and site origin. |
| WebPage, AboutPage and ContactPage | 22 general page graphs, one company page and both inquiry forms. |
| Service | 16 pages, covering the home and service catalogs, eight individual services, five industry offerings and developer hiring. |
| BreadcrumbList | All 46 non-home pages, with a canonical final destination. |
| CollectionPage and ItemList | Six collections and seven lists across the catalogs, homepage and three blog archives. |
| CreativeWork | Five individual portfolio projects and links from the catalog. |
| BlogPosting | All 16 articles use this Article subtype with headline, credited organization, photo, topic, visible update date, summary and references. |
| FAQPage | The 17 pages that show FAQs. The data describes the answers on the page. [Google has retired its FAQ rich result](https://developers.google.com/search/updates). |

All 47 pages include Open Graph and X large-image card metadata with matching titles, descriptions, image URLs and alt text. Articles and projects use their own images. Other pages use the branded preview. The local checks verify JSON parsing, page identities, relevant entity relationships, breadcrumbs and visible data consistency. They do not constitute a live rich-result test.

## AI search and answer quality

- The site provides the main content, direct answers, examples, lists and links in server-rendered HTML for Google Search and AI Overviews. Use the [Google generative search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) when assessing future content. Adding more machine-readable files alone does not establish useful evidence.
- The robots file allows public routes for Googlebot, Bingbot, OAI-SearchBot and PerplexityBot. It excludes the API path from crawling. Requests using these four user-agent names retrieved HTML and JSON-LD on the local server. A user-agent check cannot prove that a real crawler can reach the deployed site.
- The existing general permission remains in place for other agents. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) controls usage outside Google Search, including Gemini-related uses. No new restrictions on AI training were introduced. Review that preference separately from search indexing.
- [OpenAI’s search crawler](https://developers.openai.com/api/docs/bots) and [Perplexity’s crawler](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) require hosting access as well as robots permission. Check their published IP ranges against CDN or firewall restrictions. The generated `/llms.txt` is a supplemental directory of all 47 routes and their related resources. Rankings and citations depend on the individual platforms.

## Performance and navigation checks

| Local Chrome test | 390 × 844 | 1366 × 850 |
| --- | ---: | ---: |
| Pages measured | 47 | 47 |
| Median LCP across pages | 188 ms | 160 ms |
| Slowest LCP | 4,064 ms | 588 ms |
| Largest observed layout shift sum | 0 | 0.0295 |
| Longest recorded menu click event | 48 ms | 64 ms |

**The homepage needs a live performance check.** It was the only page above 2.5 seconds in the dedicated run. Five more mobile visits to the homepage measured 3,384, 2,180, 380, 432 and 180 ms. The first two spent 2,534 and 1,528 ms waiting for the first byte. The other three waited 122 ms or less. Measure cold and warm responses at the public edge and confirm that the host caches static HTML and responsive images appropriately. Keep form submissions outside that cache.

An earlier scan during compilation also saw slow loads for online admissions and the education industry page. Both were below 2.5 seconds in the separate run. The table and appendix use that dedicated run. Menu clicks were sampled with the browser’s Event Timing API. A single interaction provides a responsiveness check, with limited coverage of the user journey.

[Core Web Vitals](https://web.dev/articles/vitals) should be evaluated at the 75th percentile of real visits for mobile and desktop separately. Aim for LCP of 2.5 seconds or less, INP of 200 ms or less and CLS of 0.1 or less. Local checks cannot establish a field pass. After deployment, check representative landing pages with PageSpeed Insights and use Search Console and real-user data once enough visits are available.

The mobile menu opened on all 47 pages. On desktop, moving the pointer onto Services already opens the menu, so clicking its toggle can close it. A separate hover check opened it on all 47 pages. Enter opened it and Escape closed it on the homepage, About and Contact in keyboard tests.

## Release priorities

1. **Restore public reachability.** Confirm the intended public hostname with the hosting provider. Check domain registration, authoritative nameservers, DNS answers for the bare and www hostnames and the certificate for both. Set `NEXT_PUBLIC_SITE_URL` before building if the canonical host changes. Confirm both hosts from more than one network. Route alternate host and HTTP traffic to the final HTTPS URL in one permanent hop. Before redirecting a previous brand domain, verify ownership and map historical paths from traffic logs or search reports to their closest equivalents. Leave unknown URLs as 404s.
2. **Validate the deployment.** Check a fresh production build with the real environment. Test the redirects above, the 404 response, the two forms with a controlled inbox, the image URLs, `/robots.txt`, `/sitemap.xml` and `/llms.txt`. Check that caching, response headers, authentication, bot challenges and firewall rules do not obstruct the public pages. With a static export, verify that the host sends POST requests to the inquiry service.
3. **Confirm what search engines see.** Verify the domain in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Submit the sitemap. Use URL Inspection for the homepage, key commercial pages and a sample of every template. Compare the selected canonical and rendered content to the [page inventory](./seo-pages.md). Run the [Rich Results Test](https://search.google.com/test/rich-results) for eligible features and [Schema.org validator](https://validator.schema.org/) for the broader graph.
4. **Measure outcomes.** Record a baseline for indexed pages, impressions, non-brand clicks, click-through rates, landing pages and successful project and hiring inquiries. Segment by device and country. Track AI referrals separately when identifiable. Confirm real crawler access from logs using provider guidance. Keep inquiry names, messages, phone numbers and email addresses out of analytics. Compare four-week periods and investigate pages losing visibility or producing few qualified leads.
5. **Build evidence.** Keep public contact details consistent with the confirmed Ahmedabad office. Add approved case outcomes, attributed reviews and technical reviewers when documented. The homepage also lists FinTech, Travel & Hospitality and Manufacturing. These still lead to the inquiry flow. Create dedicated pages once there are concrete workflows, project evidence and useful answers for each. Use actual search and lead data to prioritise additional languages and markets.

## Maintaining the implementation

- The shared metadata and entity helpers are in [lib/seo.ts](../lib/seo.ts). Edit page copy and titles in the content modules, [articles](../lib/articles.ts) and [guides](../lib/guides/). The two form records are in the SEO helper. [Site configuration](../lib/site-config.ts) holds public contact and location data. `NEXT_PUBLIC_SEO_CITY` and `NEXT_PUBLIC_SEO_COUNTRIES` describe markets. Review visible location copy whenever the office or market changes.
- Maintain contextual links in [related work](../lib/related-work.ts). New articles feed the archive, sitemap and text directory. Add standalone routes to [the sitemap](../app/sitemap.ts) and [the text directory](../app/llms.txt/route.ts). Use a recorded publication date when available and change the modification date after a substantive edit. Regenerate image variants with `npm run generate:images`.
- Run `npm run typecheck`, `npm run test:inquiry`, `npm run build`, `npm run check:seo` and `npm run audit:pages` before release. Use `npm run audit:pages -- .next audit.json` for a machine-readable page inventory. For an optional static export, run `npm run build:static`, `npm run check:seo -- out` and `npm run audit:pages -- out`.
- The [audit script](../scripts/audit-pages.cjs) reads the built HTML. Browser performance, accessibility, public DNS and external destination checks are separate. This report and the keyword map record this release and should be refreshed when the page inventory changes.

## Browser measurements by page

These samples come from one unthrottled local Chrome visit per page and width with the browser cache disabled. LCP is the largest contentful paint time in milliseconds. Shift is the sum of layout shifts without recent input over the observation window. It can differ from the session-window CLS reported in field data. These values describe the initial page load only.

| Page | 390 px LCP (ms) | 390 px shift | 1366 px LCP (ms) | 1366 px shift |
| --- | ---: | ---: | ---: | ---: |
| `/` | 4064 | 0 | 588 | 0.015 |
| `/about/` | 272 | 0 | 236 | 0.0053 |
| `/services/` | 496 | 0 | 312 | 0.0088 |
| `/industries/` | 272 | 0 | 300 | 0.0028 |
| `/hire-developers/` | 476 | 0 | 344 | 0.0065 |
| `/hire-developers/inquiry/` | 152 | 0 | 404 | 0.0031 |
| `/portfolio/` | 180 | 0 | 124 | 0.0039 |
| `/contact/` | 192 | 0 | 152 | 0.0009 |
| `/privacy-policy/` | 124 | 0 | 332 | 0.0025 |
| `/terms/` | 116 | 0 | 116 | 0.0125 |
| `/portfolio/laborbis/` | 188 | 0 | 172 | 0.0295 |
| `/portfolio/aamstar-tradefame/` | 212 | 0 | 156 | 0.0062 |
| `/portfolio/workpaper/` | 180 | 0 | 124 | 0.0079 |
| `/portfolio/shri-misri-solutions/` | 124 | 0 | 160 | 0.0025 |
| `/portfolio/sgnnl/` | 164 | 0 | 140 | 0.0067 |
| `/services/software-development/` | 320 | 0 | 160 | 0.0026 |
| `/services/web-development/` | 264 | 0 | 144 | 0.0144 |
| `/services/crm-development/` | 292 | 0 | 136 | 0.0014 |
| `/services/ai-automation/` | 344 | 0 | 168 | 0.0024 |
| `/services/mobile-app-development/` | 404 | 0 | 168 | 0.0013 |
| `/services/ui-ux-design/` | 308 | 0 | 136 | 0.0018 |
| `/services/api-integration/` | 200 | 0 | 160 | 0.0019 |
| `/services/maintenance-support/` | 412 | 0 | 140 | 0.0022 |
| `/industries/healthcare/` | 400 | 0 | 200 | 0.0192 |
| `/industries/real-estate/` | 204 | 0 | 184 | 0.0164 |
| `/industries/education/` | 156 | 0 | 212 | 0.0164 |
| `/industries/retail-ecommerce/` | 208 | 0 | 192 | 0.0263 |
| `/industries/logistics/` | 208 | 0 | 164 | 0.0164 |
| `/blog/` | 108 | 0 | 120 | 0.0115 |
| `/blog/page/2/` | 192 | 0 | 112 | 0.0069 |
| `/blog/page/3/` | 148 | 0 | 196 | 0.027 |
| `/blog/clinic-appointment-scheduling/` | 152 | 0 | 152 | 0.0171 |
| `/blog/retail-inventory-sync/` | 104 | 0 | 192 | 0.0059 |
| `/blog/real-estate-crm-lead-tracking/` | 140 | 0 | 196 | 0.0038 |
| `/blog/online-admissions-portal-checklist/` | 156 | 0 | 116 | 0.0041 |
| `/blog/shipment-tracking-software/` | 120 | 0 | 164 | 0.0045 |
| `/blog/custom-software-project-brief/` | 116 | 0 | 116 | 0.0028 |
| `/blog/offline-first-mobile-app-development/` | 160 | 0 | 160 | 0.0047 |
| `/blog/usability-testing-prototype/` | 112 | 0 | 112 | 0.007 |
| `/blog/test-ai-customer-support-chatbot/` | 192 | 0 | 112 | 0.0029 |
| `/blog/prevent-duplicate-webhook-orders/` | 140 | 0 | 184 | 0.005 |
| `/blog/improve-core-web-vitals/` | 136 | 0 | 156 | 0.006 |
| `/blog/crm-data-migration-checklist/` | 188 | 0 | 136 | 0.0043 |
| `/blog/website-maintenance-checklist/` | 144 | 0 | 116 | 0.0072 |
| `/blog/custom-crm-or-off-the-shelf/` | 112 | 0 | 580 | 0.0104 |
| `/blog/ai-automation-first-steps/` | 112 | 0 | 164 | 0.0052 |
| `/blog/planning-a-business-website/` | 296 | 0 | 120 | 0.0039 |
