# OrbisNest careers SEO check

17 December 2026 · [Sitewide audit](./seo-audit.md)

**The Careers listing is ready for ordinary search in the local build. Public access remains unverified.** Both `www.orbisnest.com` and `orbisnest.com` returned `ENOTFOUND` in a network-enabled check. The comparison hostname `developers.google.com` resolved. Check the deployed hostname and DNS before requesting indexing. The test does not establish the cause of the DNS failure.

## Page results

| Local page | HTTP | Search directive | Sitemap and llms.txt | Links from home |
| --- | --- | --- | --- | --- |
| [Careers](http://localhost:3000/careers/) | 200 | index, follow | Included | 1 |
| [Laravel application](http://localhost:3000/careers/apply/laravel-developer/) | 200 | noindex, follow | Excluded | 2 |
| [Flutter application](http://localhost:3000/careers/apply/flutter-developer/) | 200 | noindex, follow | Excluded | 2 |

The public canonical URLs use `https://www.orbisnest.com` with the same paths. Each page has one H1, a unique title and description, matching Open Graph and X metadata, and a 1200 × 630 social preview. The local HTML returned with a Googlebot user agent matched the production build's titles and canonical URLs. This check does not demonstrate that Google has crawled or indexed the site.

### Careers

**Software Developer Jobs in Ahmedabad | OrbisNest**

Explore software development careers at OrbisNest in Ahmedabad. Check open roles, experience and skills, then apply online with your PDF resume.

The H1 reads “Careers at OrbisNest.” Both role titles, requirements and responsibilities appear in the HTML before JavaScript runs. Each role has a direct application link. The CollectionPage includes an ItemList with links to the two job sections.

### Laravel Developer

**Apply for Laravel Developer | OrbisNest Technologies**

Apply for the Laravel Developer role at OrbisNest in Ahmedabad. Share your experience, skills, availability and a PDF resume with our recruitment team.

### Flutter Developer

**Apply for Flutter Developer | OrbisNest Technologies**

Apply for the Flutter Developer role at OrbisNest in Ahmedabad. Share your experience, skills, availability and a PDF resume with our recruitment team.

Both application forms use WebPage markup and display the role as the H1. All three pages include Organization, WebSite and BreadcrumbList data.

## Discovery and validation

- The updated production build contains 48 indexable pages and two application forms. The automated audit checked 3,591 internal links across 50 pages and reported zero errors.
- All three paths without a trailing slash returned permanent 308 redirects to the matching canonical paths. A nonexistent application role returned 404.
- The robots rules allow public pages for Googlebot, Bingbot, OAI-SearchBot and PerplexityBot. Both application forms explicitly request exclusion from indexing. The API is excluded from crawling.

## Recommendations

1. Verify public DNS and hosting, then check the live Careers page, robots.txt and sitemap.xml. Inspect the live Careers URL in Google Search Console once reachable.
2. For Google Jobs, create an indexable description page for each role, for example `/careers/laravel-developer/` and `/careers/flutter-developer/`. Link each description to its existing application form. Add the new descriptions to the sitemap and keep the forms excluded.
3. Confirm the original posting dates, location, employment type and experience requirements before publishing JobPosting markup. Include the visible job details on the corresponding single-role page and withdraw the markup when hiring closes. [Google's job posting guidelines](https://developers.google.com/search/docs/appearance/structured-data/job-posting) reserve this markup for individual vacancies.
