import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, ArrowDown, ArrowUpRight, ChevronRight, MessagesSquare} from 'lucide-react';
import {serviceCatalog, servicesOverviewSeo} from '@/lib/service-content';
import {pageMetadata, serializeJsonLd, servicesOverviewStructuredData} from '@/lib/seo';
import {ServiceCatalog} from './service-catalog';
import '@/components/service-page.css';
import './services.css';

export const metadata: Metadata = pageMetadata(servicesOverviewSeo.title, servicesOverviewSeo.description, '/services/', true);

export default function ServicesPage() {
  return <div className="software-page services-index" id="services-top">
    <script id="services-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(servicesOverviewStructuredData())}}/>
    <section className="sw-section sw-hero" aria-labelledby="services-title">
      <div className="sw-container">
        <nav className="sw-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><ChevronRight size={14} aria-hidden/><span aria-current="page">Services</span></li>
          </ol>
        </nav>
        <div className="sw-hero-grid">
          <div>
            <p className="sw-eyebrow">OrbisNest Technologies</p>
            <h1 id="services-title">Software development, <span>design &amp; AI services.</span></h1>
            <p className="sw-description">{servicesOverviewSeo.summary}</p>
            <div className="sw-actions">
              <a href="#service-catalog" className="sw-button">Explore services <ArrowDown size={17} aria-hidden/></a>
              <Link href="/portfolio/" className="sw-text-link">View our work <ArrowUpRight size={17} aria-hidden/></Link>
            </div>
          </div>
          <div className="services-gallery" aria-hidden="true">
            <img src="/scene-crm.webp" alt="" width={587} height={439} fetchPriority="high"/>
            <img src="/scene-design.webp" alt="" width={587} height={439}/>
            <img src="/scene-ai.webp" alt="" width={587} height={439}/>
          </div>
        </div>
      </div>
    </section>

    <section className="sw-section sw-solutions-section" id="service-catalog" aria-labelledby="catalog-title">
      <div className="sw-container">
        <ServiceCatalog services={serviceCatalog.map(({slug,name,description})=>({slug,name,description}))}/>
      </div>
    </section>

    <section className="sw-container services-inquiry" aria-labelledby="services-contact-title">
      <span className="services-chat"><MessagesSquare size={26} aria-hidden/></span>
      <div>
        <h2 id="services-contact-title">Which services <span>fit your project?</span></h2>
        <p>Tell us what you want to change. We’ll help you decide what to build first.</p>
      </div>
      <div className="sw-actions">
        <Link href="/contact/" className="sw-button sw-button-navy">Discuss your project <ArrowRight size={17} aria-hidden/></Link>
        <Link href="/about/" className="sw-contact-link">About OrbisNest <ArrowUpRight size={16} aria-hidden/></Link>
      </div>
    </section>
  </div>;
}
