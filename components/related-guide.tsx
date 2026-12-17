import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {industryContent} from '@/lib/industry-content';
import {projects, projectPath} from '@/lib/portfolio-content';
import {articlePath, articlePhoto, posts, type Article} from '@/lib/articles';

type GuideTopic = {industry: NonNullable<Article['industry']>} | {service: string};

const examples: Record<string, NonNullable<Article['industry']>> = {
  'software-development': 'healthcare', 'web-development': 'retail-ecommerce',
  'crm-development': 'real-estate', 'mobile-app-development': 'logistics',
  'api-integration': 'retail-ecommerce', 'ui-ux-design': 'education',
};

export function RelatedGuide(topic: GuideTopic) {
  const post = 'industry' in topic
    ? posts.find(item => item.industry === topic.industry)
    : posts.find(item => !item.industry && item.service.slug === topic.service);
  if (!post) return null;
  const industry = 'service' in topic ? examples[topic.service] : undefined;
  const example = 'industry' in topic ? (topic.industry === 'healthcare' ? 'laborbis' : undefined)
    : topic.service === 'web-development' ? 'aamstar-tradefame'
    : topic.service === 'software-development' || topic.service === 'ai-automation' ? 'laborbis'
    : topic.service === 'ui-ux-design' ? 'shri-misri-solutions' : undefined;
  const project = projects.find(item => item.slug === example);
  return <>
  <Link className="sw-guide" href={articlePath(post)}>
    <img src={articlePhoto(post, 320)} decoding="async" width={84} height={64} loading="lazy" alt=""/>
    <span><small>Related guide</small>{post.title}</span>
    <ArrowUpRight size={18} aria-hidden/>
  </Link>
  {(project || industry) && <div className="sw-example-links">
    {industry && <Link href={'/industries/' + industry + '/'}>{industryContent[industry].title} <ArrowUpRight size={15} aria-hidden/></Link>}
    {project && <Link href={projectPath(project)}>{project.short} project <ArrowUpRight size={15} aria-hidden/></Link>}
  </div>}
  </>;
}
