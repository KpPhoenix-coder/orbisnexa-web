import {projectImage} from '@/lib/image-sources';
import {PortfolioShowcase} from '@/components/portfolio-showcase';
import {ProjectFeatures} from './project-features';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowRight, ArrowUpRight, ChevronRight, Layers} from 'lucide-react';
import {articlePath} from '@/lib/articles';
import {industryContent} from '@/lib/industry-content';
import {projectReading} from '@/lib/related-work';
import {projects} from '@/lib/portfolio-content';
import {projectMetadata, projectStructuredData, serializeJsonLd} from '@/lib/seo';
import './project.css';

type Props = {params: Promise<{project: string}>};
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({slug}) => ({project: slug}));

async function findProject({params}: Props) {
  const {project} = await params;
  return projects.find(item => item.slug === project) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return projectMetadata(await findProject(props));
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const {industry, guide} = projectReading(project);
  const software = project.slug === 'laborbis';
  return <><article className="case-page">
    <script id="project-schema" type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(projectStructuredData(project))}}/>
    <header>
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight/><Link href="/portfolio/">Portfolio</Link>
          <ChevronRight/><span aria-current="page">{project.short}</span>
        </nav>
        <div className="case-opening">
          <div>
            <h1>{project.documentTitle}</h1>
            <h2 className="case-tag">Client Overview</h2>
            <p>{project.overview}</p>
            <div className="case-actions">
              <a target="_blank" rel="noopener noreferrer" href={'https://' + project.domain}>Visit {project.domain} <ArrowUpRight/></a>
              <Link href="/contact/">Start a similar project <ArrowRight/></Link>
            </div>
          </div>
          <figure>
            <img {...projectImage(project.image)} alt={project.alt} fetchPriority="high"/>
          </figure>
        </div>
      </div>
    </header>
    <div className="wrap case-body">
      <div className="case-copy">
        <section>
          <h2>Project Summary</h2>
          {project.paragraphs.map(text => {
            const start = text.indexOf('https://');
            return start < 0 ? <p key={text}>{text}</p> :
              <p key={text}>{text.slice(0, start)}<a target="_blank" rel="noopener noreferrer" href={text.slice(start)}>{text.slice(start)}</a></p>;
          })}
          {industry && <p>Explore our <Link href={'/industries/' + industry + '/'}>{industryContent[industry].title.toLowerCase()} services</Link>.</p>}
          {guide && <p>Related guide · <Link href={articlePath(guide)}>{guide.title}</Link></p>}
        </section>
      </div>
      <section className="case-details">
        <h2><Layers/> Project details</h2>
        <dl>
          {project.facts.map(([label, value]) =>
            <div key={label}>
              <dt>{label}</dt>
              <dd>{label === 'Website' ? <a target="_blank" rel="noopener noreferrer" href={'https://' + value}>{value} <ArrowUpRight/></a> : value}</dd>
            </div>
          )}
          <div>
            <dt>Service</dt>
            <dd><Link href={software ? '/services/software-development/' : '/services/web-development/'}>
              {software ? 'Custom software development' : 'Web development'} <ArrowUpRight/>
            </Link></dd>
          </div>
        </dl>
      </section>
      <ProjectFeatures project={project}/>
    </div>
  </article>
  <PortfolioShowcase currentSlug={project.slug}/>
  </>;
}
