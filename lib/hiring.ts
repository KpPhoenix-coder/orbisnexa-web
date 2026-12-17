import type {TechnologyName} from './technologies';

export const hireSlug = 'hire-developers';
export const hireLabel = 'Hire Developers';
export const hirePath = '/' + hireSlug + '/';
export const hireInquiry = hirePath + 'inquiry/';

export const hiringRoles = [
  {title: 'Frontend developers', label: 'Frontend', tools: ['React', 'Next.js', 'Vue', 'Angular'],
    description: 'Turn designs into responsive dashboards, account pages and checkout flows with React, Next.js, Vue or Angular.'},
  {title: 'Backend developers', label: 'Backend', tools: ['Laravel', 'PHP', 'Node.js', 'Python'],
    description: 'Build APIs, set up user permissions and connect business systems with PHP, Laravel, Node.js or Python.'},
  {title: 'Mobile app developers', label: 'Mobile apps', tools: ['Flutter', 'React Native', 'Android', 'iOS'],
    description: 'Build for Android and iOS with Flutter or React Native, or work on an existing native app.'},
  {title: 'CMS & e-commerce developers', label: 'CMS & e-commerce', tools: ['WordPress', 'Shopify', 'WooCommerce'],
    description: 'Customise a WordPress site, extend a Shopify theme or connect WooCommerce orders to your inventory system.'},
  {title: 'AI automation developers', label: 'AI automation', tools: ['Python', 'OpenAI', 'n8n'],
    description: 'Use Python, OpenAI and n8n to extract document data, route requests and flag exceptions for review.'},
  {title: 'UI/UX designers', label: 'UI/UX design', tools: ['Figma'],
    description: 'Map user journeys, test a Figma prototype and give developers detailed layouts for each screen and interaction.'},
] satisfies {title: string; label: string; tools: TechnologyName[]; description: string}[];

export const hiringSkills = ['PHP', 'Laravel', 'Node.js', 'Python', 'React', 'Next.js', 'Vue', 'Angular',
  'React Native', 'Flutter', 'Android', 'iOS', 'WordPress', 'Shopify', 'UI/UX'];

export function expertiseInquiry(expertise: string) {
  return hireInquiry + '?expertise=' + encodeURIComponent(expertise);
}
