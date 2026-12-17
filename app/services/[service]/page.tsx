import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {ServiceDetail} from '@/components/service-detail';
import {getServiceDetail, serviceDetails} from '@/lib/service-content';
import {pageMetadata} from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {return serviceDetails.map(service => ({service: service.slug}));}

export async function generateMetadata({params}: {params: Promise<{service: string}>}): Promise<Metadata> {
  const {service: slug} = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();
  return pageMetadata(service.seo.title, service.seo.description, '/services/' + slug + '/', true);
}

export default async function ServicePage({params}: {params: Promise<{service: string}>}) {
  const {service: slug} = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();
  return <ServiceDetail service={service}/>;
}
