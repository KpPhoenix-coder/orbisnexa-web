import Link from 'next/link';
import {ArrowUpRight, ChevronDown, ChevronRight} from 'lucide-react';
import {applicationPath, careersDescription, careersPath, careersTitle, vacancies} from '@/lib/careers';
import {careersStructuredData, pageMetadata, serializeJsonLd} from '@/lib/seo';
import {JobFacts} from './job-facts';
import './careers.css';

export const metadata = pageMetadata(careersTitle, careersDescription, careersPath);

export default function Careers() {
  return <div className="careers-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(careersStructuredData())}}/>
    <div className="wrap">
      <nav aria-label="Breadcrumb" className="careers-trail">
        <Link href="/">Home</Link><ChevronRight size={14}/><span aria-current="page">Careers</span>
      </nav>
      <header className="careers-hero">
        <img src="/hero-services.webp" width={1200} height={800} alt="Colleagues discussing mobile app layouts" fetchPriority="high"/>
        <div>
          <p className="contact-label">Join our team</p>
          <h1>Careers at <span>OrbisNest.</span></h1>
          <p>Work alongside designers, developers and QA engineers in Ahmedabad. Build web and mobile products from the first prototype through launch.</p>
        </div>
      </header>
      <section aria-labelledby="vacancies">
        <h2 id="vacancies">Open positions <span>{vacancies.length}</span></h2>
        {!vacancies.length && <p>There are no open positions right now. Please check back for new roles.</p>}
        <div className="job-grid">
          {vacancies.map(job => <article className="job-card" id={job.slug} key={job.slug}>
            <div className="job-identity">
              <img width={52} height={52} src={job.logo} alt=""/>
              <div><p>{job.department}</p><h3>{job.title}</h3></div>
            </div>
            <JobFacts job={job}/>
            <p className="job-description">{job.description}</p>
            <div className="job-actions">
              <details>
                <summary>View requirements<ChevronDown size={16}/></summary>
                <div>
                  <h4>What you’ll do</h4>
                  <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
                  <h4>What you’ll bring</h4>
                  <ul>{job.requirements.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </details>
              <Link href={applicationPath(job)} className="job-apply" aria-label={'Apply now for ' + job.title}>
                Apply now <ArrowUpRight size={17}/>
              </Link>
            </div>
          </article>)}
        </div>
      </section>
    </div>
  </div>;
}
