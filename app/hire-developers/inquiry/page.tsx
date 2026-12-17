import InquiryForm from '@/app/contact/inquiry-form';
import {inquiryMetadata, inquiryStructuredData, serializeJsonLd} from '@/lib/seo';

export const metadata = inquiryMetadata('hiring');

export default function DeveloperInquiryPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(inquiryStructuredData('hiring'))}}/>
    <InquiryForm kind="hiring"/>
  </>;
}
