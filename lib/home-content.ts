import {companyName, serviceAreaText} from './site-config';

export const homepageSeo = {
  title: 'Custom Software, Web & AI Development | OrbisNexa',
  description: `OrbisNexa builds custom software, websites, mobile apps, CRM systems and AI automation${serviceAreaText ? ` for businesses in ${serviceAreaText}` : ' for businesses'}. Discuss your project with our team.`,
  heading: 'Software, Web &',
  accent: 'AI Development.',
  summary: `${companyName} designs and develops custom software, websites, mobile apps, CRM systems and AI automation${serviceAreaText ? ` for businesses in ${serviceAreaText}` : ' for businesses'}. Connect your customer experience, data and everyday workflows with a solution built around your requirements.`,
};

export const homepageServices = [
  {slug: 'web-development', title: 'Website & Web App Development', description: 'Responsive business websites, e-commerce stores and web portals built for clear navigation, accessible content and useful customer journeys.'},
  {slug: 'mobile-app-development', title: 'Mobile App Development', description: 'Customer-facing and internal mobile applications, from early prototypes to cross-platform experiences with connected backend systems and APIs.'},
  {slug: 'ai-automation', title: 'AI Automation & Assistants', description: 'Document-aware AI assistants, information extraction and workflow automation, with human review and evaluation planned around the task.'},
  {slug: 'crm-development', title: 'Custom CRM Development', description: 'Customer relationship management systems that bring leads, sales pipelines, follow-ups, reporting and business integrations into one workspace.'},
  {slug: 'ui-ux-design', title: 'UI/UX & Product Design', description: 'User journeys, wireframes, interactive prototypes and reusable design systems that make websites and applications easier to understand and use.'},
  {slug: 'software-development', title: 'Custom Software Development', description: 'Business applications, SaaS platforms and operations tools designed around your requirements, permissions, data flows and existing systems.'},
];

export const supportingServices = [
  {slug: 'api-integration', title: 'API Integration', description: 'Connect your CRM, website and business tools through APIs, webhooks and data synchronization.'},
  {slug: 'maintenance-support', title: 'Maintenance & Support', description: 'Plan bug fixes, performance improvements and future releases for your website or application.'},
];

export const homepageFaqs = [
  ['What services does OrbisNexa Technologies provide?', 'OrbisNexa Technologies provides custom software development, website and web app development, mobile app development, CRM development, AI automation, UI/UX design, API integration, and maintenance and support. The scope and deliverables are agreed around your business requirements.'],
  ['Can you build custom software or a CRM around our business process?', 'Yes. We start by mapping your users, sales stages, data and approval workflows. A custom application or CRM can then be designed around the required features, permissions, reporting and connections to your existing systems.'],
  ['How can AI automation help with everyday business work?', 'AI automation can help with document processing, finding information and repetitive workflows. We identify a defined use case, prototype with representative data, and evaluate accuracy, operating cost and human review requirements before expanding it.'],
  ['How long does a software, website or mobile app project take?', 'The timeline depends on scope, design requirements, integrations and technical complexity. During discovery, we agree on priorities, milestones and dependencies so the delivery plan reflects the work your project needs.'],
  ['How much does custom development cost?', 'Development is estimated for each project after reviewing the requirements. The number of features, design work, integrations, data migration, testing and ongoing support all affect the scope and cost. Share a project brief to discuss an estimate.'],
  ['Can you improve an existing website, application or codebase?', 'Yes. We can review the existing product and agree on targeted improvements, API integrations or a phased rebuild. The review helps identify constraints, dependencies and the parts that can be retained.'],
  ['Do you offer maintenance and support after launch?', 'Maintenance and support can be included in the project plan. This can cover bug fixes, performance improvements and future releases, with responsibilities and availability agreed before work begins.'],
  ['What should we prepare before discussing a project?', 'Share the business problem, intended users, essential features, existing systems, budget range and preferred timing. Screenshots, workflow examples or an initial brief help the team ask useful questions and recommend the next steps.'],
  ['How are communication, source code and project ownership handled?', 'Communication channels, review milestones, source code access, confidentiality and ownership are agreed in the project contract. These decisions are documented before development begins.'],
] as const;
