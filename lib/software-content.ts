import {serviceAreaText} from './site-config';

export const softwarePath = '/services/software-development/';
export const softwareServiceName = 'Custom Software Development';
export const softwareSeo = {
  title: 'Custom Software Development Services | OrbisNest',
  description: 'Build business applications, SaaS platforms and connected workflows with OrbisNest. Explore custom software development, integrations, testing and support.',
  summary: `OrbisNest Technologies provides custom software development${serviceAreaText ? ' for businesses in ' + serviceAreaText : ''}. We build SaaS platforms and internal tools around your approval rules and reporting needs. For example, LabOrbis lets diagnostic labs track samples, issue reports and manage billing in one workspace.`,
};

export const softwareSolutions = [
  {title: 'Business applications', description: 'Bring everyday operations into one application, from requests and approvals to reporting and team coordination.', examples: 'Operations · Approvals · Reporting'},
  {title: 'SaaS product development', description: 'Turn a product idea into a web-based platform, with account management, user roles and a roadmap for future releases.', examples: 'Product platforms · MVPs · User accounts'},
  {title: 'Internal tools & workflows', description: 'Give your team focused tools for the work that spreadsheets and disconnected processes make difficult to manage.', examples: 'Admin tools · Task flows · Dashboards'},
  {title: 'Customer & partner portals', description: 'Create a shared space for customers or partners to manage information, send requests and follow progress.', examples: 'Self-service · Requests · Collaboration'},
  {title: 'Software & API integration', description: 'Connect your application with CRM, payment, inventory or other business tools, with data mapping and error handling.', examples: 'APIs · Data flows · Connected systems'},
  {title: 'Application modernization', description: 'Review an existing application and plan improvements to its interface, architecture or integrations through manageable releases.', examples: 'System reviews · Migration · New features'},
] as const;

export const softwareFit = [
  {title: 'Your workflow needs more flexibility', description: 'Approvals, user roles or business rules are difficult to manage in your current tools.'},
  {title: 'Your systems need to work together', description: 'Teams repeat the same data entry or move information manually between applications.'},
  {title: 'Your next idea needs its own foundation', description: 'A new product, portal or service needs capabilities that existing software does not cover well.'},
] as const;

export const softwareProcess = [
  {title: 'Discover & define', description: 'Map users, priorities, business rules and existing systems. Agree on the problem and the scope worth building.', output: 'Requirements & delivery priorities'},
  {title: 'Design & plan', description: 'Shape key user journeys, data flows and architecture. Review the proposed solution before development.', output: 'Experience & technical plan'},
  {title: 'Development', description: 'Build in short iterations, review working features together and incorporate feedback.', output: 'Working releases to review'},
  {title: 'QA Testing', description: 'Test critical workflows, permissions and integrations. Fix defects and retest before launch.', output: 'Test results & verified fixes'},
  {title: 'Launch & improve', description: 'Prepare deployment, documentation and handover. Agree on maintenance and the next improvements.', output: 'Release & support plan'},
] as const;

export const softwareFoundations = [
  {title: 'Thoughtful architecture', description: 'Clear application boundaries, understandable data flows and a structure that supports future changes.'},
  {title: 'Access & data protection', description: 'Permissions, input validation and handling of sensitive information planned around the application.'},
  {title: 'Testing that follows the work', description: 'Checks focused on important user journeys, business rules, integrations and release readiness.'},
  {title: 'A clear handover', description: 'Documentation, configuration guidance and source access discussed as part of the project agreement.'},
] as const;

export const softwareFaqs = [
  ['What is custom software development?', 'Custom software development creates an application around a specific business need, user group or workflow. It can include business applications, SaaS platforms, internal tools, customer portals and integrations with existing systems.'],
  ['When should a business consider custom software?', 'Custom software is worth exploring when existing tools cannot support important workflows, teams repeatedly move data between systems, or a new product needs specific features. We review the requirements and existing options before agreeing on a development approach.'],
  ['How much does custom software development cost?', 'Cost depends on the features, user roles, integrations, data migration, testing and support required. We discuss the scope and priorities first, then agree on an estimate, milestones and an engagement model before development.'],
  ['How long does a custom software project take?', 'The timeline depends on the scope, design decisions, integrations and review process. Discovery helps define a realistic delivery plan. A focused first release can address the highest-priority workflows while later releases add more capabilities.'],
  ['Can you integrate software with our current CRM or other tools?', 'Yes. We can assess the APIs, data formats, access permissions and limitations of your existing systems. The integration plan covers data mapping, synchronization, error handling and the workflows that depend on those connections.'],
  ['Can you improve an existing application and support it after launch?', 'We can review an existing application and discuss improvements, migrations or additional integrations. Maintenance, issue handling, updates, documentation and ongoing support are defined in the project agreement.'],
] as const;
