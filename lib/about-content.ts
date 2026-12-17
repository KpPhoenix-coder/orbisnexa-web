import {office, serviceAreaText} from './site-config';

export const aboutSeo = {
  title: 'About OrbisNest | Software Development Team in India',
  description: 'Meet the OrbisNest software development team in Ahmedabad, India. See how we plan, design, build, test and support business software and websites.',
  summary: `Our software development team in ${office.city}, ${office.country}, helps businesses turn everyday tasks into working software. We test your website, app or CRM with you before launch.${serviceAreaText && serviceAreaText !== office.city + ', ' + office.country ? ' Service areas include ' + serviceAreaText + '.' : ''}`,
};

export const aboutCapabilities = [
  {
    title: 'Customer experiences',
    description: 'Business websites, online stores and mobile apps that make it easier for people to discover, use and return to your services.',
    services: ['Website development', 'Mobile applications', 'UI/UX design'],
    href: '/services/web-development/',
    link: 'Explore web development',
  },
  {
    title: 'Connected business systems',
    description: 'Custom applications, CRM platforms and API integrations shaped around your teams, customer information and everyday operations.',
    services: ['Custom software', 'CRM development', 'API integration'],
    href: '/services/software-development/',
    link: 'Explore custom software',
  },
  {
    title: 'AI & workflow automation',
    description: 'Document-aware assistants and connected workflows for repetitive tasks, with access controls and human review considered from the start.',
    services: ['AI assistants', 'Workflow automation', 'System integration'],
    href: '/services/ai-automation/',
    link: 'Explore AI automation',
  },
] as const;

export const aboutPrinciples = [
  {title: 'Understand before building', description: 'We ask about the people, processes and constraints behind the request. A shared understanding gives the project a useful starting point.'},
  {title: 'Keep the conversation clear', description: 'We discuss scope, trade-offs and progress in plain language, with regular opportunities for you to review the work and shape what comes next.'},
  {title: 'Build with care', description: 'Usability, accessibility, security and maintainability guide our decisions. We plan the checks around the journeys that matter to your business.'},
  {title: 'Think beyond launch', description: 'Documentation, handover and future improvements belong in the conversation early. Your product should be understandable and ready to evolve.'},
] as const;

export const aboutProcess = [
  {title: 'Discover', description: 'Understand your goals, users, current tools and priorities.', output: 'A shared project brief'},
  {title: 'Design', description: 'Map the experience, agree on scope and choose the technical approach.', output: 'An agreed solution plan'},
  {title: 'Development', description: 'Build in stages, review progress together and refine the work based on feedback.', output: 'A working version to review'},
  {title: 'QA Testing', description: 'Test key workflows against agreed requirements, fix issues and retest before launch.', output: 'Test results and verified fixes'},
  {title: 'Launch & Support', description: 'Prepare the release, hand over the work and agree on future support.', output: 'A practical next-step plan'},
] as const;

export const aboutFaqs = [
  ['What does OrbisNest Technologies do?', 'OrbisNest Technologies provides custom software development, website development, mobile app development, CRM development, AI automation, UI/UX design, API integration and maintenance and support. We help connect customer experiences with the business systems behind them.'],
  ['How does OrbisNest work with a new client?', 'We begin with a conversation about your business goals, users, existing systems and priorities. We then discuss scope, the design and technical approach, delivery milestones and review points before development begins.'],
  ['Can you improve an existing website, app or CRM?', 'Yes. We can discuss an existing product, review its current setup and identify useful improvements. The agreed work may include interface changes, new features, integrations, performance improvements or a staged rebuild.'],
  ['How do you approach AI automation projects?', 'We start with a specific workflow and assess the information, integrations and review steps it needs. We discuss data access, limitations and how to evaluate the results before agreeing on an AI assistant or automation approach.'],
  ['Do you offer support after a project launches?', 'Maintenance and support can be included in the project agreement. We discuss handover, documentation, updates, issue handling and future releases so that responsibilities and the scope of ongoing support are clear.'],
] as const;
