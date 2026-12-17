import {industries} from '@/lib/content';
import {articlePath, posts} from '@/lib/articles';
import {projects, projectPath} from '@/lib/portfolio-content';
import {homepageFaqs, homepageSeo} from '@/lib/home-content';
import {policies} from '@/lib/legal-content';
import {companyName, office, officePhone, contactEmail, publicUrl} from '@/lib/site-config';
import {hiring} from '@/lib/hiring-content';
import {archivePages, archivePath} from '@/lib/blog';
import {hireInquiry, hirePath} from '@/lib/hiring';
import {serviceCatalog} from '@/lib/service-content';
import {careersPath, careersDescription} from '@/lib/careers';

export const dynamic='force-static';

export function GET(){
  const lines=[
    `# ${companyName}`,'',`> ${homepageSeo.summary}`,'',
    '## Company and project inquiries','',
    `Our office is in ${office.city}, ${office.region}, ${office.country}. Reach the team at ${[contactEmail, officePhone].filter(Boolean).join(' or ')}.`, '',
    `- [Homepage](${publicUrl('/')}): Company overview, services, process and project questions.`,
    `- [About OrbisNest](${publicUrl('/about/')}): Company purpose, mission, vision, capabilities, development principles, delivery process and company FAQs.`,
    `- [Contact](${publicUrl('/contact/')}): Send a project inquiry to OrbisNest Technologies.`,
    `- [${hiring.name}](${publicUrl(hirePath)}): ${hiring.seo.summary}`,
    `- [Developer hiring inquiry](${publicUrl(hireInquiry)}): Share the role, team size, engagement model and preferred start for your team.`,
    `- [Careers](${publicUrl(careersPath)}): ${careersDescription}`,
    ...Object.entries(policies).map(([slug, policy]) => `- [${policy.title}](${publicUrl('/' + slug + '/')}) ${policy.description}`),
    '', '## Services','',
    `- [All services](${publicUrl('/services/')}): Browse software, websites, CRM, AI automation, mobile apps, UI/UX, API integration and maintenance.`,
    ...serviceCatalog.map(service=>`- [${service.name}](${publicUrl('/services/'+service.slug+'/')}): ${service.seo.summary}`),
    '', '## Industries and resources','',
    `- [Industries](${publicUrl('/industries/')}): Healthcare, real estate, education, retail and e-commerce, and logistics.`,
    ...industries.map(({title,slug,description})=>'- ['+title+']('+publicUrl('/industries/'+slug+'/')+'): '+description),
    `- [Portfolio](${publicUrl('/portfolio/')}): ${projects.map(project => project.short).join(', ')}.`,
    '', '## Industry and technology guides','',
    `- [All articles](${publicUrl('/blog/')}): Guides to custom software, web and mobile development, CRM, UI/UX, AI automation, API integration and maintenance.`,
    ...archivePages(posts.length).slice(1).map(page => `- [Blog archive page ${page}](${publicUrl(archivePath(page))})`),
    ...posts.map(post=>`- [${post.title}](${publicUrl(articlePath(post))}): ${post.description}` +
      (post.industry ? ` [${post.category} solutions](${publicUrl('/industries/'+post.industry+'/')})` : '')),
    '', '## Portfolio projects','',
    ...projects.map(project=>`- [${project.short}](${publicUrl(projectPath(project))}): ${project.description}`),
    '', '## Project questions','',
    ...homepageFaqs.flatMap(([question,answer])=>[`### ${question}`,'',answer,'']),
  ];
  return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
