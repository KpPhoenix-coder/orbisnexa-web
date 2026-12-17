import Link from 'next/link';
import {
  ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, Clock3, ClipboardCheck,
  Layers3, Plus, Users,
} from 'lucide-react';
import {expertiseInquiry, hireInquiry, hirePath, hiringRoles} from '@/lib/hiring';
import {hiring, hiringModels} from '@/lib/hiring-content';
import {pageMetadata, serializeJsonLd, serviceStructuredData} from '@/lib/seo';
import {technologyGroups} from '@/lib/technologies';
import {InquiryPanel} from '@/components/inquiry-panel';
import './hiring.css';

export const metadata = pageMetadata(hiring.seo.title, hiring.seo.description, hirePath);

const technologyLogos = new Map(technologyGroups.flatMap(group => group.items).map(item => [item.name, item.logo]));
const modelIcons = [Users, ClipboardCheck, Clock3];

export default function HireDevelopersPage() {
  return <div className="software-page hire-page">
    <script id="hire-developers-structured-data" type="application/ld+json"
      dangerouslySetInnerHTML={{__html: serializeJsonLd(serviceStructuredData(hiring, hiring.slug, 'root'))}}/>
    <section className="sw-section sw-hero" aria-labelledby="hiring-title">
      <div className="sw-container">
        <nav className="sw-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><ChevronRight size={14} aria-hidden/><span aria-current="page">{hiring.name}</span></li>
          </ol>
        </nav>
        <div className="sw-hero-grid">
          <div>
            <p className="sw-eyebrow">OrbisNest Technologies</p>
            <h1 id="hiring-title">Hire dedicated <span>developers in India.</span></h1>
            <p className="sw-description">{hiring.seo.summary}</p>
            <div className="sw-actions">
              <Link className="sw-button" href={hireInquiry}>Discuss your team <ArrowRight size={17} aria-hidden/></Link>
              <a className="sw-text-link" href="#roles">Explore roles <ArrowDown size={16} aria-hidden/></a>
            </div>
          </div>
          <div className="hire-photo">
            <img src="/blog/crm-workshop-1440.webp"
              srcSet="/blog/crm-workshop-640.webp 640w, /blog/crm-workshop-1440.webp 1440w"
              sizes="(max-width: 760px) 94vw, (max-width: 1440px) 46vw, 620px"
              alt="Product team reviewing a design together at a workstation" width={1440} height={810} fetchPriority="high"/>
            <Link href="/portfolio/"><Layers3 size={18} aria-hidden/>View our work <ArrowUpRight size={16} aria-hidden/></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="sw-section sw-solutions-section" id="roles" aria-labelledby="roles-title">
      <div className="sw-container">
        <div className="sw-heading-row">
          <div>
            <p className="sw-eyebrow">Roles and skills</p>
            <h2 id="roles-title">Hire by <span>expertise.</span></h2>
          </div>
          <p className="sw-description">Select a role to start your inquiry. If you need a mix of skills, tell us about the first feature you want to build.</p>
        </div>
        <div className="hire-roles">
          {hiringRoles.map(({title, description, tools}) =>
            <Link key={title} className="hire-role" href={expertiseInquiry(title)} aria-label={'Ask about hiring ' + title}>
              <div className="hire-tools">
                {tools.map(tool => <img key={tool} src={technologyLogos.get(tool)} loading="lazy" decoding="async" width={27} height={27} alt=""/>)}
                <span><ArrowUpRight size={18} aria-hidden/></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Link>
          )}
        </div>
      </div>
    </section>

    <section className="sw-section" id="engagement-models" aria-labelledby="models-title">
      <div className="sw-container sw-fit-grid">
        <div>
          <p className="sw-eyebrow">Engagement models</p>
          <h2 id="models-title">One developer or <span>a dedicated team?</span></h2>
          <p className="sw-description">For a single integration, one backend developer might be enough. For a new mobile product, you may need a designer, an app developer and someone to build the API. We’ll help you decide who to involve and when.</p>
          <Link className="sw-text-link" href="/services/">Explore our services <ArrowUpRight size={16} aria-hidden/></Link>
        </div>
        <div className="hire-models">
          {hiringModels.map(({title, description}, index) => {
            const Icon = modelIcons[index];
            return <div key={title}>
              <span className="sw-soft-icon"><Icon size={21} aria-hidden/></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>;
          })}
        </div>
      </div>
    </section>

    <section className="sw-section sw-faq-section" id="hire-developers-faq" aria-labelledby="hiring-faq-title">
      <div className="sw-container sw-faq-grid">
        <div>
          <p className="sw-eyebrow">Frequently asked questions</p>
          <h2 id="hiring-faq-title">Hiring dedicated <span>developers.</span></h2>
          <p className="sw-description">Plan your budget, working hours, code access and support before you bring a developer into your team.</p>
          <Link className="sw-text-link" href={hireInquiry}>Ask a hiring question <ArrowRight size={16} aria-hidden/></Link>
        </div>
        <div className="sw-faq-list">
          {hiring.faqs.map(([question, answer], index) =>
            <details key={question} id={'hire-developers-question-' + (index + 1)} name="hire-developers-faq" open={index === 0}>
              <summary>{question}<Plus size={19} aria-hidden/></summary>
              <p>{answer}</p>
            </details>
          )}
        </div>
      </div>
    </section>

    <InquiryPanel
      titleId="hire-contact-title"
      heading={<>Who do you need <span>on your team?</span></>}
      description="Tell us what you want to ship next. We’ll discuss the right skills, availability and estimated cost with you."
      primary={{href: hireInquiry, label: 'Share your requirements'}}
      secondary={{href: '/about/', label: 'About OrbisNest'}}
      checklist={[
        'Your product and first milestone',
        'Current team and technology stack',
        'Preferred start date and weekly hours',
        'Time zone and budget range',
      ]}
    />
  </div>;
}
