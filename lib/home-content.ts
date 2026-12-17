import {companyName, office, serviceAreaText} from './site-config';

export const homepageSeo = {
  title: `Software Development Company in ${office.city} | OrbisNest`,
  description: `OrbisNest builds custom software, websites, mobile apps, CRM systems and AI automation in ${office.city}, ${office.country}. Explore our work and discuss your project.`,
  heading: 'Software, Web &',
  accent: 'AI Development.',
  summary: `${companyName} builds custom software, websites, mobile apps and CRM systems${serviceAreaText ? ` for businesses in ${serviceAreaText}` : ' for businesses'}. We connect your sales and accounting tools and use AI to extract invoice details and route enquiries to the right team.`,
};

export const homepageServices = [
  {slug: 'web-development', title: 'Website & Web App Development', description: 'Build a responsive website, online store or portal that makes it easy for customers to take action.'},
  {slug: 'mobile-app-development', title: 'Mobile App Development', description: 'Give customers and teams mobile apps that connect to your existing systems.'},
  {slug: 'ai-automation', title: 'AI Automation & Assistants', description: 'Extract data from documents and automate routine tasks with human review where needed.'},
  {slug: 'crm-development', title: 'Custom CRM Development', description: 'Track leads, sales conversations and follow-ups in one shared workspace.'},
  {slug: 'ui-ux-design', title: 'UI/UX & Product Design', description: 'Test ideas with interactive prototypes and build a consistent design system.'},
  {slug: 'software-development', title: 'Custom Software Development', description: 'Create SaaS platforms and internal tools around your workflows, roles and data.'},
];

export const supportingServices = [
  {slug: 'api-integration', title: 'API Integration', description: 'Keep your website, CRM and business tools in sync with APIs and webhooks.'},
  {slug: 'maintenance-support', title: 'Maintenance & Support', description: 'Fix bugs, improve performance and plan updates for your website or app.'},
];

export const companyDescription = `${companyName} is a software development company based in ${office.city}, ${office.region}, ${office.country}. We build custom software, websites, mobile apps and CRM systems. Our team also provides UI/UX design, API integration, AI automation and ongoing maintenance.`;

export const homepageFaqs = [
  ['What is OrbisNest and what services does it offer?', companyDescription],
  ['Can you build custom software or a CRM around our business process?', 'Yes. We start by mapping your users, sales stages, data and approval workflows. A custom application or CRM can then be designed around the required features, permissions, reporting and connections to your existing systems.'],
  ['How can AI automation help with everyday business work?', 'AI automation can help with document processing, finding information and repetitive workflows. We identify a defined use case, prototype with representative data, and evaluate accuracy, operating cost and human review requirements before expanding it.'],
  ['How long does a software, website or mobile app project take?', 'The timeline depends on scope, design requirements, integrations and technical complexity. During discovery, we agree on priorities, milestones and dependencies so the delivery plan reflects the work your project needs.'],
  ['How much does custom development cost?', 'Development is estimated for each project after reviewing the requirements. The number of features, design work, integrations, data migration, testing and ongoing support all affect the scope and cost. Share a project brief to discuss an estimate.'],
  ['Can you improve an existing website, application or codebase?', 'Yes. We can review the existing product and agree on targeted improvements, API integrations or a phased rebuild. The review helps identify constraints, dependencies and the parts that can be retained.'],
  ['Do you offer maintenance and support after launch?', 'Maintenance and support can be included in the project plan. This can cover bug fixes, performance improvements and future releases, with responsibilities and availability agreed before work begins.'],
  ['What should we prepare before discussing a project?', 'Share the business problem, intended users, essential features, existing systems, budget range and preferred timing. Screenshots, workflow examples or an initial brief help the team ask useful questions and recommend the next steps.'],
  ['How are communication, source code and project ownership handled?', 'Communication channels, review milestones, source code access, confidentiality and ownership are agreed in the project contract. These decisions are documented before development begins.'],
] as const;
