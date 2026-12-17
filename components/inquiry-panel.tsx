import type {ReactNode} from 'react';
import Link from 'next/link';
import {ArrowRight, ArrowUpRight, Check, MessagesSquare} from 'lucide-react';
import './service-page.css';

type InquiryPanelProps = {
  titleId: string;
  heading: ReactNode;
  description: string;
  primary: {href: string; label: string};
  secondary: {href: string; label: string};
  checklist: readonly string[];
};

export function InquiryPanel({titleId, heading, description, primary, secondary, checklist}: InquiryPanelProps) {
  return <section className="sw-section sw-inquiry" aria-labelledby={titleId}>
    <div className="sw-container">
      <div className="sw-contact-panel">
        <div>
          <p className="sw-eyebrow">Talk to OrbisNest</p>
          <h2 id={titleId}>{heading}</h2>
          <p>{description}</p>
          <div className="sw-actions">
            <Link className="sw-button sw-button-navy" href={primary.href}>{primary.label} <ArrowRight size={17} aria-hidden/></Link>
            <Link className="sw-contact-link" href={secondary.href}>{secondary.label} <ArrowUpRight size={16} aria-hidden/></Link>
          </div>
        </div>
        <div className="sw-project-brief">
          <MessagesSquare size={27} aria-hidden/><h3>What to include</h3>
          <ul>
            {checklist.map(point =>
              <li key={point}><Check size={16} aria-hidden/>{point}</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  </section>;
}
