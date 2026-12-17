import {projectImage} from '@/lib/image-sources';
import Link from 'next/link';
import {ArrowDown, ArrowUpRight, Plus} from 'lucide-react';
import './portfolio-showcase.css';

import {projectPath, projects, portfolioFaqs} from '@/lib/portfolio-content';
import {portfolioStructuredData, serializeJsonLd} from '@/lib/seo';

import {ProjectSlider} from './project-slider';

export function PortfolioShowcase({currentSlug}: {currentSlug?: string}) {
  const index = projects.findIndex(project => project.slug === currentSlug);
  const related = index >= 0;
  const cards = related ? [...projects.slice(index + 1), ...projects.slice(0, index)] : projects;
  return <section className={related ? 'related-work work-showcase' : 'nx-section work-showcase'}
    id={related ? 'related-projects' : 'portfolio'} aria-labelledby="portfolio-heading" aria-roledescription="carousel">
    <div className={related ? 'wrap' : 'nx-container'}>
      <ProjectSlider key={currentSlug} title={related ? 'Related projects' : 'Web and software development projects'}>
        {cards.map(project =>
          <Link key={project.slug} className="work-card" href={projectPath(project)}>
            <div className="work-art">
              <img {...projectImage(project.image, true)} alt={project.alt} decoding="async" loading="lazy"/>
            </div>
            <div className="work-caption">
              <div><span>{project.category}</span><h3>{project.short}</h3></div>
              <ArrowUpRight aria-hidden/>
            </div>
          </Link>
        )}
      </ProjectSlider>
    </div>
  </section>;
}

export function PortfolioPage() {
  const [lead, ...websites] = projects;
  return <div className="folio">
    <script id="portfolio-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(portfolioStructuredData())}}/>
    <section className="folio-hero">
      <div className="wrap folio-split">
        <div className="folio-intro">
          <p className="folio-label">OrbisNest portfolio</p>
          <h1>Web &amp; Software <em>Projects<span>.</span></em></h1>
          <p className="folio-deck">Explore our custom laboratory management software and business websites for exporters, accounting firms and financial service providers.</p>
          <div className="folio-actions">
            <Link href="/contact/">Start a project <ArrowUpRight size={19}/></Link>
            <a href="#websites">View websites <ArrowDown size={16}/></a>
          </div>
        </div>
        <article className="folio-lead">
          <Link href={projectPath(lead)}>
            <div className="folio-art">
              <img {...projectImage(lead.image)} alt={lead.alt} fetchPriority="high"/>
            </div>
            <div className="folio-caption">
              <div><h2>{lead.name}</h2><small>Laboratory SaaS</small></div>
              <span className="folio-arrow"><ArrowUpRight/></span>
            </div>
          </Link>
          <details className="folio-info"><summary>About LabOrbis</summary><p>{lead.summary}</p></details>
        </article>
      </div>
    </section>
    <section className="wrap folio-web" id="websites">
      <p className="folio-label">Web development</p>
      <h2>Business websites<span>.</span></h2>
      <div className="folio-grid">
        {websites.map(project =>
          <article key={project.domain}>
            <Link href={projectPath(project)}>
              <div className="folio-art">
                <img {...projectImage(project.image)} alt={project.alt} decoding="async" loading="lazy"/>
              </div>
              <div className="folio-caption">
                <div><small>{project.category}</small><h3>{project.name}</h3></div>
                <span className="folio-arrow"><ArrowUpRight/></span>
              </div>
            </Link>
            <p>{project.summary}</p>
          </article>
        )}
      </div>
    </section>
    <section className="folio-guide">
      <div className="wrap">
        <div>
          <p className="folio-label">Project FAQs</p>
          <h2>Planning a website or software project?</h2>
          <nav aria-label="Related development services">
            <Link href="/services/web-development/">Web development <ArrowUpRight size={17}/></Link>
            <Link href="/services/software-development/">Custom software development <ArrowUpRight size={17}/></Link>
          </nav>
        </div>
        <div className="folio-questions">
          {portfolioFaqs.map(([question, answer]) =>
            <details key={question}>
              <summary>{question}<Plus size={17} aria-hidden/></summary>
              <p>{answer}</p>
            </details>
          )}
        </div>
      </div>
    </section>
  </div>;
}
