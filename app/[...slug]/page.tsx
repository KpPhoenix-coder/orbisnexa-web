import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {BlogArchive, ArticlePage} from '@/components/articles';
import {IndustryPage, IndustriesOverview} from '@/components/industry-page';
import {InquiryPanel} from '@/components/inquiry-panel';
import {LegalPage} from '@/components/legal-page';
import {PortfolioPage} from '@/components/portfolio-showcase';
import {posts} from '@/lib/articles';
import {archivePages} from '@/lib/blog';
import {industries} from '@/lib/content';
import {industryContent, industriesOverviewSeo} from '@/lib/industry-content';
import {policies} from '@/lib/legal-content';
import {portfolioSeo} from '@/lib/portfolio-content';
import {archiveMetadata, articleMetadata, pageMetadata} from '@/lib/seo';

const roots = ['industries', 'portfolio', 'blog', 'privacy-policy', 'terms'];
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...roots.map(page => ({slug:[page]})),
    ...industries.map(item => ({slug:['industries', item.slug]})),
    ...archivePages(posts.length).slice(1).map(page => ({slug:['blog', 'page', String(page)]})),
    ...posts.map(post => ({slug:['blog', post.slug]})),
  ];
}

type PageProps = {params: Promise<{slug:string[]}>};
const titles: Record<string, string> = {
  industries: industriesOverviewSeo.title, portfolio: portfolioSeo.title,
};
const descriptions: Record<string, string> = {
  industries: industriesOverviewSeo.description, portfolio: portfolioSeo.description,
};

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {slug} = await params;
  const [root, key] = slug;
  if (root === 'blog') {
    if (!key || key === 'page' && slug[2]) return archiveMetadata(Number(slug[2] || 1));
    const post = posts.find(item => item.slug === key);
    if (!post) notFound();
    return articleMetadata(post);
  }
  if (root === 'privacy-policy' || root === 'terms') {
    const {title, description} = policies[root];
    return pageMetadata(title, description, '/' + root + '/');
  }
  const industry = root === 'industries' && key ? industryContent[key as keyof typeof industryContent] : undefined;
  return pageMetadata(industry?.title || titles[root], industry?.description || descriptions[root], '/' + slug.join('/') + '/');
}

export default async function Page({params}: PageProps) {
  const {slug} = await params;
  const [a,b] = slug;
  if (a === 'blog') {
    if (!b || b === 'page' && slug[2]) return <BlogArchive page={Number(slug[2] || 1)}/>;
    const post = posts.find(item => item.slug === b);
    if (!post) notFound();
    return <ArticlePage post={post}/>;
  }
  if (a === 'industries') {
    if (!b) return <IndustriesOverview/>;
    const industry = industries.find(item => item.slug === b);
    if (!industry) notFound();
    return <IndustryPage slug={b as keyof typeof industryContent} name={industry.title}/>;
  }
  if (a === 'portfolio') return <>
    <PortfolioPage/>
    <div className="software-page">
      <InquiryPanel
        titleId="folio-invite-title"
        heading={<>Have a project <span>in mind?</span></>}
        description="Tell us what you’d like to build and which project caught your eye. We’ll help you plan the scope, timeline and budget."
        primary={{href: '/contact/', label: 'Discuss your project'}}
        secondary={{href: '/#process', label: 'How we work'}}
        checklist={[
          'Your goals and who will use the product',
          'Key features and integrations',
          'A portfolio example you like',
          'Target launch date and budget range',
        ]}
      />
    </div>
  </>;
  if (a === 'privacy-policy' || a === 'terms') return <LegalPage slug={a}/>;
  notFound();
}
