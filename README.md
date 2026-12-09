# OrbisNexa Technologies

Next.js App Router + TypeScript + Tailwind CSS. 25 content pages, static export, responsive navigation, original copy and existing brand logo.

## Local development (Windows PowerShell)

Install Node.js 22 LTS. Extract the ZIP, open the project folder in VS Code, and run:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. Set NEXT_PUBLIC_SITE_URL to your real HTTPS domain and NEXT_PUBLIC_CONTACT_EMAIL to your actual inquiry email in .env.local. Restart the dev server after changes.

## Build and hosting

`npm run build` produces `out/` for static hosting. Deploy that folder or connect a Git repository to AWS Amplify using the included amplify.yml. Set public environment variables before building. Static export does not support server API routes. For local production preview use a static server such as `npx serve out` (or use npm start).

## Customize

- lib/content.ts: services, industries and blog articles.
- app/page.tsx: homepage.
- app/[...slug]/page.tsx: generated detail and overview pages.
- app/contact/page.tsx: local inquiry builder; no server delivery. Configure an email address to enable mailto, or integrate a secure backend with validation, rate limiting and email delivery before accepting online submissions.
- public/logo.png: existing raster logo, cropped to visible bounds.
- app/globals.css and tailwind.config.js: solid navy/orange design.

## Before publication

Confirm additional service offerings and target industries. Portfolio entries are explicitly illustrative, not actual client work. Replace them with approved projects when available. Review draft legal pages against real company details, hosting and privacy practices. Configure domain and email, verify sitemap, test contact delivery if a backend is added, and run accessibility and browser tests. No analytics or external tracking are included. Current company counters are design sample values requested for the preview; replace them with verified figures before publication. The testimonial section remains explicitly labeled as a placeholder. The former client logo placeholders have been replaced with a connected business solutions section.

Content organization reference: https://solguruz.com/ (service/industry/resource taxonomy only; original copy).

## SEO and AI search configuration

Copy the public settings in `.env.example` into `.env.local` or your hosting build environment. `NEXT_PUBLIC_SITE_URL` must be the final origin, including HTTPS and without a path. `NEXT_PUBLIC_SEO_CITY` and comma-separated `NEXT_PUBLIC_SEO_COUNTRIES` are optional service markets; they do not create an office address. Leave unknown values empty. Restart development or rebuild the static export after changing these values.

The homepage has a stable descriptive H1, service content, project FAQs, social metadata and linked Organization, WebSite, WebPage, Service and FAQ JSON-LD. FAQ text and schema share one source. Sample company figures and placeholder feedback are omitted from structured data and marked to exclude them from Google snippets.

Canonical URLs, social image URLs, sitemap entries and absolute schema URLs use the configured domain. They are omitted when the domain is empty, rather than publishing a made-up hostname. `/llms.txt` contains a supplemental text directory generated from the visible service and FAQ content. It is not a Google ranking feature or a guarantee that AI systems will cite the site.

`robots.txt` permits public crawling, including OAI-SearchBot and PerplexityBot. Hosting firewall and bot settings must also allow legitimate search crawlers. Optional Google and Bing verification token variables add the relevant verification tags. After deployment, verify the domain in Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and inspect the live homepage. Search indexing and AI citations are controlled by those services.

Validation: run `npm run typecheck`, `npm run build`, then `npm run check:seo`. The SEO check validates domain and location configuration, sitemap URLs, JSON-LD escaping, exported headings and metadata, visible FAQ/schema consistency, and crawler resources. Run `npm run generate:social-preview` after changing the branded social artwork source.
