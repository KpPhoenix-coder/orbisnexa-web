import {inquiryMetadata, inquiryStructuredData, serializeJsonLd} from '@/lib/seo';

export const metadata = inquiryMetadata('project');

export default function ContactLayout({children}: {children: React.ReactNode}) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(inquiryStructuredData('project'))}}/>
    {children}
  </>;
}
