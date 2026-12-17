import {policies} from '@/lib/legal-content';
import {projectPath, projects} from '@/lib/portfolio-content';
import type {MetadataRoute} from 'next';
import {services,industries,siteUrl} from '@/lib/content';
import {articlePath, posts} from '@/lib/articles';
import {archivePages, archivePath} from '@/lib/blog';
import {hireInquiry, hirePath} from '@/lib/hiring';
import {careersPath} from '@/lib/careers';
export const dynamic='force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = [
    '/', '/about/', '/services/', '/industries/', hirePath, hireInquiry, '/portfolio/', '/contact/', '/privacy-policy/', '/terms/',
    careersPath, ...projects.map(projectPath),
    ...services.map(service => '/services/' + service.slug + '/'),
    ...industries.map(industry => '/industries/' + industry.slug + '/'),
    ...archivePages(posts.length).map(archivePath),
    ...posts.map(articlePath),
  ];
  // Publish an edit date only when the content record supplies it.
  const edited = new Map(posts.map(post => [articlePath(post), post.updated]));
  for (const [slug, page] of Object.entries(policies)) edited.set('/' + slug + '/', page.updated);
  return paths.map(path => ({url: new URL(path, siteUrl).href, lastModified: edited.get(path)}));
}
