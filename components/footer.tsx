import Link from 'next/link';
import {AnalyticsChoice} from './analytics-choice';
import {ArrowUpRight, Instagram, Linkedin, Mail, Phone} from 'lucide-react';
import {industries, services} from '@/lib/content';
import {companyName, contactEmail, socialProfiles} from '@/lib/site-config';
import {FooterGroup} from './footer-group';
import './footer.css';

const groups = [
  {id:'company', title:'Company', links:[
    ['Home','/'], ['About Us','/about/'], ['Why OrbisNest','/#why-us'],
    ['Portfolio','/portfolio/'], ['Careers','/careers/'], ['Blog','/blog/']
  ]},
  {id:'services', title:'Services', overview:'/services/', links:services.map(s=>[s.title, '/services/'+s.slug+'/'])},
  {id:'industries', title:'Industries', overview:'/industries/', links:industries.map(({title,slug})=>[title, '/industries/'+slug+'/'])},
  {id:'work', title:'Work with us', links:[
    ['Hire Developers','/hire-developers/'], ['Engagement Models','/#engagement'],
    ['Our Process','/#process'], ['Technologies','/#stack'], ['Contact Us','/contact/']
  ]}
];

export function Footer(){
  const email = contactEmail || 'info@orbisnest.com';
  return <footer className="site-footer">
    <div className="site-container">
      <div className="foot-identity">
        <Link className="foot-logo" href="/" aria-label="OrbisNest home">
          {/* Reverse the navy and white in the shared wordmark while retaining the orange. */}
          <svg width="0" height="0" aria-hidden="true" focusable="false">
            <filter id="foot-wordmark" colorInterpolationFilters="sRGB">
              <feColorMatrix values="-.069 -.473 -.640 0 1.212
                                     -.592 -.284 -.063 0 1.044
                                     -.830 -.149  .271 0  .944
                                      0     0     0    1  0"/>
            </filter>
          </svg>
          <img src="/responsive/orbisnest-logo-540.webp" srcSet="/responsive/orbisnest-logo-360.webp 360w, /responsive/orbisnest-logo-540.webp 540w" sizes="180px" loading="lazy" decoding="async" alt={companyName} width={180} height={60}/>
        </Link>
        <p>Where Intelligence Meets Innovation</p>
        <address className="foot-contact">
          <a href={'mailto:'+email}><Mail size={18} aria-hidden/><span><small>Email us</small>{email}</span></a>
          <a href="tel:+919408679295"><Phone size={18} aria-hidden/><span><small>Call us</small>+91 94086 79295</span></a>
        </address>
        <Link className="foot-action" href="/contact/">Start a project <ArrowUpRight size={17} aria-hidden/></Link>
      </div>
      <nav className="foot-directory" aria-label="Footer">
        {groups.map(({id,title,links,overview})=>
          <FooterGroup key={id} id={'footer-'+id} title={title} overview={overview}>
            {links.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}
          </FooterGroup>
        )}
      </nav>
      <div className="foot-legal">
        <span>© {new Date().getFullYear()} {companyName}<span className="foot-rights">. All rights reserved.</span></span>
        <nav className="foot-social" aria-label="Social profiles">
          {Object.entries(socialProfiles).map(([name, href]) => {
            const icon = name === 'LinkedIn' ? <Linkedin size={17} aria-hidden/> :
              name === 'Instagram' ? <Instagram size={18} aria-hidden/> :
              <span aria-hidden className="foot-google">G</span>;
            return href
              ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={companyName + ' on ' + name + ' (opens in a new tab)'} title={name}>{icon}</a>
              : <span key={name} role="img" aria-label={name + ' unavailable'} title={name + ' unavailable'}>{icon}</span>;
          })}
        </nav>
        <div>
          <Link href="/#faq">FAQs</Link>
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <AnalyticsChoice/>
          <Link href="/terms/">Terms of Use</Link>
        </div>
      </div>
    </div>
  </footer>
}
