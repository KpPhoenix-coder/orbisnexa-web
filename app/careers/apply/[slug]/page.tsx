import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft, ChevronRight} from 'lucide-react';
import {applicationPath, careersPath, findJob, resumeLimitMB, vacancies} from '@/lib/careers';
import {careersStructuredData, pageMetadata, serializeJsonLd} from '@/lib/seo';
import {JobFacts} from '../../job-facts';
import {ApplicationForm} from '../application-form';
import '../../../contact/contact.css';
import '../../careers.css';
import '../application.css';

type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return vacancies.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const job = findJob((await params).slug);
  if (!job) notFound();
  return {
    ...pageMetadata('Apply for ' + job.title, 'Apply for the ' + job.title + ' role at OrbisNest in ' + job.location +
      '. Share your experience, skills, availability and a PDF resume with our recruitment team.', applicationPath(job)),
    robots: {index: false, follow: true, googleBot: {index: false, follow: true}},
  };
}

export default async function Apply({params}: Props) {
  const job = findJob((await params).slug);
  if (!job) notFound();
  return <div className="contact-page application-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(careersStructuredData(job))}}/>
    <div className="wrap">
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link><ChevronRight size={14}/>
        <Link href={careersPath}>Careers</Link><ChevronRight size={14}/>
        <span aria-current="page">{job.title}</span>
      </nav>
      <div className="application-layout">
        <div className="contact-intro job-summary">
          <p className="contact-label">Applying for</p>
          <h1>{job.title}</h1>
          <p>{job.description}</p>
          <JobFacts job={job}/>
          <Link href={careersPath + '#' + job.slug}><ArrowLeft size={16}/> Back to open positions</Link>
        </div>
        <ApplicationForm slug={job.slug} title={job.title} limitMB={resumeLimitMB()}/>
      </div>
    </div>
  </div>;
}
