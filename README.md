# OrbisNest Technologies

Next.js, TypeScript and Tailwind CSS. The site prerenders its pages and handles inquiries and job applications through server-side SMTP endpoints.

## Local development (Windows PowerShell)

Install Node.js 22 LTS. Extract the ZIP, open the project folder in VS Code, and run:

```powershell
npm install
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Open http://localhost:3000. The site defaults to https://www.orbisnest.com and info@orbisnest.com. Override NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_CONTACT_EMAIL in .env.local as needed. Restart the dev server after changes.

## Build and hosting

Run `npm run build` followed by `npm start` to serve the production Next.js app. The marketing pages are prerendered. The POST endpoints `/api/inquiry/` and `/api/careers/` need a Node.js server with outbound SMTP access. On AWS Amplify the included build spec targets `.next`. Choose Next.js compute hosting and supply the private settings to the running server using your host’s secure secret settings. Do not put credentials into build artifacts or public environment variables.

For a separate static copy run `npm run build:static` and `npm run check:seo -- out`. This optional build exports `out/` without the Node endpoints. A static host must proxy `/api/inquiry/` and `/api/careers/` on the same origin to the server deployment to enable email. Run the standard build again before using `npm start`.

## Careers and applications

Edit the static roles in `lib/careers.ts` and rebuild. Give each job a unique URL slug. Set `active` to `false` or `openings` to zero to remove a role from the list and stop accepting applications. Deploy the pages and API together. The public list is at `/careers/`. Each open role has its own `/careers/apply/[slug]/` form, excluded from indexing and the sitemap.

Set `CAREERS_TO` to one recruiting inbox in the server environment. To reuse the inquiry inbox, use `CAREERS_TO=$INQUIRY_TO` in a Next.js env file with `INQUIRY_TO` defined. Enter the actual recipient address in your hosting dashboard. Both SMTP formats below require `CAREERS_TO` for applications. A missing or invalid address stops delivery.

Set `CAREERS_MAX_RESUME_MB` to 1, 2 or 3 at build time and runtime. It defaults to 3. Allow multipart requests to `/api/careers/` up to the selected limit plus 64 KiB for form fields and headers. The server validates the fields and PDF, then sends one recruiting email with the attached resume and the candidate’s Reply-To address. Applicants see a reference after SMTP acceptance.

The website processes applications in memory without a database or upload folder. Limit access to the recruiting mailbox and set its retention policy. File format checks do not replace malware scanning. Apply request limits at the host across server instances.

## Inquiry delivery

Fill in the following settings in the ignored `.env.local` for development and separately in your deployment’s server environment. Restart the server after changes. Keep the public address in `NEXT_PUBLIC_CONTACT_EMAIL` separate from delivery settings.

| Variable | Purpose |
| --- | --- |
| `INQUIRY_TO` | One plain recipient address. Address lists are rejected. |
| `INQUIRY_LOGO_URL` | Optional direct public HTTPS address of the header image. Defaults to `/email-logo.png` on `NEXT_PUBLIC_SITE_URL`. |
| `SMTP_HOST` | Mail provider's SMTP hostname without a protocol or port. |
| `SMTP_PORT` | SMTP submission port. The example uses 587. |
| `SMTP_SECURE` | Set `false` for required STARTTLS on 587 or `true` for implicit TLS on 465. |
| `SMTP_USER` | SMTP login supplied by your provider. |
| `SMTP_PASS` | SMTP password or app password. Escape literal dollar signs as `\$` in a Next.js env file. |
| `SMTP_FROM` | One sender address authorised by your provider. |
| `SMTP_FROM_NAME` | Display name in the recipient’s inbox. Defaults to OrbisNest Website. |

You can alternatively use the complete `MAIL_*` format. Leave `SMTP_HOST` empty and set `MAIL_MAILER=smtp`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_ENCRYPTION`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME` and `ERROR_REPORT_EMAIL`. In this mode, `ERROR_REPORT_EMAIL` is the sole inquiry recipient. Use `ssl` for implicit TLS or `tls` for required STARTTLS.

Project inquiries at `/contact/` and hiring inquiries at `/hire-developers/inquiry/` go to the same configured inbox. Role and skill links preselect the hiring form’s `expertise` field. Existing `/contact/?service=hire-developers` links redirect to the hiring form.

The server builds HTML and plain text in `lib/inquiry-email.ts`. Both versions include the time in India, contact details and message. Project emails include the service and engagement. Hiring emails include the role or skill, team size, engagement model and preferred start. The same inquiry reference appears in the subject and footer.

The optional phone field defaults to India (+91). When a number is provided, the browser and server validate it with `libphonenumber-js` using the two-letter region in `phoneCountry`. The form sends `phone` in international E.164 format. Email notifications show the formatted number and include a tap-to-call link in the HTML version.

The HTML header loads the logo over HTTPS without attaching a file. The server checks the image with a HEAD request and caches the result for five minutes. Use a public PNG, JPEG or GIF that requires no sign-in or redirects. If the image is unavailable, new messages use a styled OrbisNest wordmark. Mail clients that block remote images can show the image’s alternate text.

The visitor’s email is used for Reply-To. The form shows success only after SMTP acceptance. It keeps the entered details on failure. Delivery to the final inbox depends on your email provider. The endpoint accepts JSON, validates service and role choices, and limits requests per running process to three per email and 30 total in a ten-minute window. For multiple servers, configure a shared request limit at the host or gateway.

`npm run test:inquiry` runs inquiry and application checks with a fake transport. It does not use your credentials or send external email.

## Customize

- Edit services and industries in `lib/content.ts`.
- Edit the blog in `lib/articles.ts`.
- app/page.tsx: homepage.
- app/about/page.tsx and app/about/about.css: company page, using the shared brand, typography and spacing tokens.
- lib/about-content.ts: About page copy, capabilities, principles, process and shared visible/schema FAQs.
- app/services/software-development/page.tsx: dedicated custom software development service page.
- lib/software-content.ts: software service SEO copy, solution types, delivery stages, engineering principles and shared visible/schema FAQs.
- app/services/page.tsx: Services overview with all eight services and a structured service catalog.
- app/services/[service]/page.tsx and lib/service-content.ts: seven additional service pages, with individual content, metadata, technologies and FAQs.
- components/service-detail.tsx, service-page.css and service-visual.tsx: shared service layout and styles, with individual service visuals.
- app/[...slug]/page.tsx: generated detail and overview pages.
- Both pages use `app/contact/inquiry-form.tsx` with separate project and hiring fields, `lib/inquiry.ts` for shared validation and `pages/api/inquiry.ts` for server-only delivery.
- public/logo.png: existing raster logo, cropped to visible bounds.
- app/globals.css and tailwind.config.js: solid navy/orange design.

## Adding a blog article

1. Create a typed article in `lib/guides/` and import it at the top of `posts` in `lib/articles.ts`. Give it a unique URL slug and keep existing slugs stable. Use the actual edit date for `updated` in YYYY-MM-DD format.
2. Provide a summary for the cards, a short answer for the intro and a distinct search title and description. Reuse a category name to group related posts. New categories appear in the topic filter automatically.
3. Save two WebP versions of the photo in `public/blog/` as `<name>-640.webp` and `<name>-1440.webp`. Set `photo.name` to the shared name and `photo.height` to the height of the 1440-pixel version. Include descriptive alt text, the photographer and the source URL.
4. Use unique section IDs for the contents links. Set the service slug to an existing service page. For industry guides, also set `industry` to a key from `lib/industry-content.ts`, such as `real-estate`. Each industry page features its newest guide. Each service page features its newest service guide. Set `related` to two existing article slugs to choose the next reads. Checklists, sources and worked examples are optional.
5. Run `npm run build` and `npm run check:seo`. The homepage shows the first three articles. The blog creates a new archive page every six entries and adds article and archive URLs to the sitemap.

## Before publication

Confirm additional service offerings and target industries. The homepage slider links to all five projects. All five projects and their SEO fields live in lib/portfolio-content.ts with banners in public/portfolio. Keep the policies and revision dates in `lib/legal-content.ts` aligned with company details, hosting, inquiry handling and client agreements. Configure domain and email, verify sitemap, verify delivery to the configured inbox, and run accessibility and browser tests. No analytics or external tracking are included. Homepage counts come from the site content. The carousel uses fictional examples when `clientQuotes` in `components/testimonials.tsx` is empty. Replace them with client-approved feedback before publishing. Give each quote a unique, stable ID. The first approved entry replaces all examples.

Content organization reference: https://solguruz.com/ (service/industry/resource taxonomy only; original copy).

## SEO and AI search configuration

[Read the site audit](docs/seo-audit.md) and [inspect each page’s title, description, canonical URL and search intent](docs/seo-pages.md). These reports are snapshots. Run the checks below after a content change.

- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin, with no path. The default is `https://www.orbisnest.com`. Rebuild after changing public settings. Use the public contact email only for website and organization metadata.
- Edit the office and phone in `lib/site-config.ts`. The service area defaults to Ahmedabad and India. Override `NEXT_PUBLIC_SEO_CITY` and comma-separated `NEXT_PUBLIC_SEO_COUNTRIES` for confirmed markets. An empty setting omits that part of the service area. New markets do not create additional office addresses.
- Keep search copy with the page data in `lib/*-content.ts`, `lib/articles.ts` and `lib/guides/`. Both contact page records live in `lib/seo.ts`. Shared helpers generate canonical, Open Graph, X and JSON-LD fields before hydration. Use `serializeJsonLd` for embedded data.
- Add new standalone routes to `app/sitemap.ts` and `app/llms.txt/route.ts`. New articles appear automatically. Use `published` only for a known publication date. Keep `updated` accurate. Related project and guide links live in `lib/related-work.ts`.
- Run `npm run generate:images` after adding or changing the original photos. Commit the resulting WebP files in `public/responsive/`. The generator uses sharp from the locked Next.js installation. Update Open Graph dimensions if the source aspect ratio changes. Use `npm run generate:social-preview` for brand artwork.
- In the Next.js server build, `next.config.mjs` handles permanent redirects. A static host must implement equivalent redirects at the edge and proxy the inquiry endpoint. Keep redirects outside the XML sitemap.
- Crawlers can read public content at the root. Keep API endpoints private to the application and check host-level firewall access. Public verification variables for Google and Bing belong in build settings. Credentials must stay server-side.

### Release checks

```sh
npm run typecheck
npm run test:inquiry
npm run build
npm run check:seo
npm run audit:pages
```

Run `npm run audit:pages -- .next audit.json` for a machine-readable inventory. For a separate static build run `npm run build:static`, `npm run check:seo -- out` and `npm run audit:pages -- out`. The HTML audit compares all output pages to the sitemap, checks headings, metadata, assets, FAQ copy, cross-links and fragments, and calculates internal click depth. Check the deployed domain separately for DNS, TLS, redirects and crawler access.
