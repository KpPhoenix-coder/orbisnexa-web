import {homepageFaqs, homepageSeo, homepageServices, supportingServices} from '@/lib/home-content';
import {companyName, publicUrl} from '@/lib/site-config';

export const dynamic='force-static';

export function GET(){
  const lines=[
    `# ${companyName}`,'',`> ${homepageSeo.summary}`,'',
    '## Company and project inquiries','',
    `- [Homepage](${publicUrl('/')}): Company overview, services, process and project questions.`,
    `- [About OrbisNexa](${publicUrl('/about/')}): Mission and development principles.`,
    `- [Contact](${publicUrl('/contact/')}): Discuss requirements and prepare a project inquiry.`,
    '', '## Services','',
    ...[...homepageServices,...supportingServices].map(service=>`- [${service.title}](${publicUrl('/services/'+service.slug+'/')}): ${service.description}`),
    '', '## Industries and resources','',
    `- [Industries](${publicUrl('/industries/')}): Healthcare, real estate, education, retail and e-commerce, and logistics.`,
    `- [Solution concepts](${publicUrl('/portfolio/')}): Illustrative CRM, AI assistant and customer portal concepts; these are not completed client case studies.`,
    `- [Technology insights](${publicUrl('/blog/')}): Articles about CRM selection, AI automation and website planning.`,
    '', '## Project questions','',
    ...homepageFaqs.flatMap(([question,answer])=>[`### ${question}`,'',answer,'']),
  ];
  return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
