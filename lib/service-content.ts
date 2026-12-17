import {serviceAreaText} from './site-config';
import {softwareSeo, softwareServiceName} from './software-content';
import type {TechnologyName} from './technologies';

type Copy = {title: string; description: string};
export type ServiceDetailContent = {
  slug: string;
  name: string;
  eyebrow: string;
  heading: readonly [string, string];
  lead: readonly [string, string];
  seo: {title: string; description: string; summary: string};
  action: string;
  benefits: readonly Copy[];
  solutionsHeading: readonly [string, string];
  solutionsIntro: string;
  solutions: readonly (Copy & {examples: string})[];
  fitHeading: readonly [string, string];
  fitIntro: readonly [string, string];
  fit: readonly Copy[];
  process: readonly (Copy & {output: string})[];
  foundations: readonly Copy[];
  technologyIntro: string;
  technologies: readonly {label: string; names: readonly TechnologyName[]}[];
  faqs: readonly (readonly [string, string])[];
  related: readonly string[];
  contactHeading: readonly [string, string];
  contactIntro: string;
};

function summary(service: string, detail: string) {
  return `OrbisNest Technologies provides ${service}${serviceAreaText ? ' for businesses in ' + serviceAreaText : ''}. ${detail}`;
}

export const serviceDetails: readonly ServiceDetailContent[] = [
  {
    slug: 'web-development', name: 'Website Development', eyebrow: 'A better digital first impression',
    heading: ['Website', 'Development.'], lead: ['Clear experiences.', 'Built for your customers.'],
    seo: {
      title: 'Website & Web App Development Services | OrbisNest',
      description: 'Build a responsive website, online store or customer portal with OrbisNest. Compare CMS options and connect forms, payments and CRM tools.',
      summary: summary('website and web application development', 'We build responsive websites, online stores and customer portals. Buyers can compare products and request a quote while your team manages the catalogue and tracks enquiries in your CRM.'),
    },
    action: 'Discuss your website',
    benefits: [
      {title: 'Designed for real visitors', description: 'Clear content, navigation and next steps.'},
      {title: 'Ready for different screens', description: 'Responsive layouts across devices.'},
      {title: 'Connected behind the scenes', description: 'CMS, forms and integrations planned together.'},
    ],
    solutionsHeading: ['Your digital presence.', 'Thoughtfully built.'],
    solutionsIntro: 'From an informative company website to a web application with customer accounts, we shape the experience around what visitors need to do.',
    solutions: [
      {title: 'Business websites', description: 'Present your company, services and expertise through clear pages that help visitors understand your offer and start a conversation.', examples: 'Company sites · Service pages · Enquiries'},
      {title: 'Web applications', description: 'Build browser-based tools with the features, user roles and business rules your product needs.', examples: 'SaaS interfaces · Dashboards · Workflows'},
      {title: 'E-commerce experiences', description: 'Plan product discovery, cart and checkout journeys, with the payment and inventory connections agreed for your store.', examples: 'Online stores · Catalogues · Checkout'},
      {title: 'Customer portals', description: 'Give customers or partners a shared space to manage requests, find information and follow updates.', examples: 'Accounts · Requests · Self-service'},
      {title: 'CMS development', description: 'Make everyday content changes manageable with a content structure, editing tools and templates suited to your team.', examples: 'WordPress · Content models · Templates'},
      {title: 'Website improvements', description: 'Review an existing site and address usability, accessibility, performance or technical SEO issues through focused changes.', examples: 'Redesigns · Site reviews · Integrations'},
    ],
    fitHeading: ['Make every visit', 'a clearer experience.'],
    fitIntro: ['A website should help visitors understand your business and find a useful next step. We look at the content, journeys and systems that shape that experience.', 'Whether you need a new website or improvements to an existing one, we agree on the audience, essential pages and success measures before building.'],
    fit: [
      {title: 'Your message has become hard to find', description: 'Visitors struggle to understand your services, navigate the site or reach the right contact point.'},
      {title: 'Your site no longer fits your business', description: 'New services, products or customer needs have outgrown the existing structure and features.'},
      {title: 'Your team needs more useful connections', description: 'Forms, content updates or customer information need to work with the tools behind your website.'},
    ],
    process: [
      {title: 'Plan the experience', description: 'Understand your audience, content, pages and essential visitor journeys.', output: 'Content & website brief'},
      {title: 'Design the interface', description: 'Review layouts, navigation and responsive behaviour before development.', output: 'An agreed design direction'},
      {title: 'Build & connect', description: 'Build the pages, set up the CMS and connect forms and integrations.', output: 'A working website to review'},
      {title: 'QA Testing', description: 'Check links, forms and layouts across browsers and devices. Fix and retest issues.', output: 'Verified visitor journeys'},
      {title: 'Launch & maintain', description: 'Prepare hosting, redirects, metadata and handover, with ongoing support agreed separately.', output: 'Launch & maintenance plan'},
    ],
    foundations: [
      {title: 'Responsive by design', description: 'Layouts and interactions considered for mobile, tablet and desktop use.'},
      {title: 'Accessible content', description: 'Readable typography, meaningful headings and keyboard access considered throughout the build.'},
      {title: 'Search-ready structure', description: 'Page titles, descriptions, internal links, sitemap and structured data planned around the site content.'},
      {title: 'A manageable website', description: 'Editing workflows, documentation and maintenance responsibilities discussed before handover.'},
    ],
    technologyIntro: 'The website platform depends on your content, functionality and editing needs. We discuss custom development and established CMS or commerce tools around those requirements.',
    technologies: [
      {label: 'Web interfaces', names: ['React', 'Next.js', 'TypeScript']},
      {label: 'CMS & commerce', names: ['WordPress', 'Shopify', 'WooCommerce']},
      {label: 'Application logic', names: ['Node.js', 'Laravel', 'PHP']},
      {label: 'Hosting & delivery', names: ['AWS', 'Vercel', 'Cloudflare']},
    ],
    faqs: [
      ['What types of websites does OrbisNest develop?', 'We develop business websites, web applications, customer portals, CMS-driven websites and online stores. The pages, features and integrations are agreed around your audience and business requirements.'],
      ['Will my website work on mobile devices?', 'Responsive layouts are part of our website development approach. We plan and test the main pages and interactions across the screen sizes and browsers agreed for the project.'],
      ['Can our team update the website content?', 'Yes. We can discuss a CMS, reusable page templates and an editing workflow for your team. The right approach depends on what you need to update and how much control different editors should have.'],
      ['Is SEO included in website development?', 'We can include technical and on-page foundations such as descriptive metadata, headings, internal links, sitemap and relevant structured data. Search rankings and indexing are controlled by search providers and are not guaranteed.'],
      ['Can you redesign an existing website?', 'Yes. We review the current website, content, integrations and visitor journeys before agreeing on a redesign. When URLs change, we discuss a redirect plan and the steps needed to preserve useful content and navigation.'],
      ['What affects the cost and timeline of a website?', 'A brochure site can use a few reusable layouts. A store also needs product imports, checkout and payment testing. Share your page list, sample content and integrations so we can estimate each milestone.'],
    ],
    related: ['ui-ux-design', 'api-integration', 'maintenance-support'],
    contactHeading: ['Your next website.', 'Let’s shape the experience.'],
    contactIntro: 'Tell us who your website needs to reach, what visitors should be able to do and which systems it needs to connect with.',
  },
  {
    slug: 'crm-development', name: 'CRM Development', eyebrow: 'Customer relationships, connected',
    heading: ['Custom CRM', 'Development.'], lead: ['A clearer customer view.', 'A more connected team.'],
    seo: {
      title: 'Custom CRM Development Services | OrbisNest',
      description: 'Plan a custom CRM with OrbisNest. Migrate customer data, route website leads, manage sales follow-ups and track pipeline performance.',
      summary: summary('custom CRM development', 'We connect website enquiries to your sales pipeline. A custom CRM can assign each lead, show overdue follow-ups and route quotes to a manager for approval.'),
    },
    action: 'Discuss your CRM project',
    benefits: [
      {title: 'A shared customer view', description: 'Customer information in the right context.'},
      {title: 'Workflows that fit your team', description: 'Sales stages and responsibilities made clear.'},
      {title: 'Useful business connections', description: 'Connect forms, communication and reporting.'},
    ],
    solutionsHeading: ['Better customer context.', 'More coordinated work.'],
    solutionsIntro: 'A CRM should reflect how relationships move through your business. We plan the information, permissions and actions your team needs at each stage.',
    solutions: [
      {title: 'Lead & contact management', description: 'Organize customer details, enquiry sources and relationship history so teams can find the information they need.', examples: 'Customer records · Lead sources · History'},
      {title: 'Sales pipeline workflows', description: 'Map your sales stages, responsibilities and handoffs in a workspace that supports the way your team sells.', examples: 'Pipelines · Stages · Team ownership'},
      {title: 'Follow-ups & activities', description: 'Coordinate tasks, meeting notes and reminders around customer conversations and agreed next steps.', examples: 'Tasks · Reminders · Activity logs'},
      {title: 'Dashboards & reporting', description: 'Turn agreed business questions into useful views of opportunities, activity and pipeline progress.', examples: 'Reports · Filters · Management views'},
      {title: 'CRM integrations', description: 'Connect your website, communication tools or other business systems with data mapping and synchronization rules.', examples: 'Website forms · APIs · Data flows'},
      {title: 'Migration & improvements', description: 'Review an existing CRM and plan data cleanup, migration or targeted feature improvements.', examples: 'Data migration · Cleanup · Extensions'},
    ],
    fitHeading: ['Keep the relationship.', 'Connect the details.'],
    fitIntro: ['Customer information often grows across inboxes, spreadsheets and separate tools. We start by understanding who needs that information and how it moves through your business.', 'The result may be a custom CRM, an integration or focused improvements to your current system. We agree on the useful first step together.'],
    fit: [
      {title: 'Customer information is spread across tools', description: 'Teams need a shared view of contacts, conversations and the next action.'},
      {title: 'Your sales process needs a closer fit', description: 'Stages, approvals or permissions are difficult to manage in your current CRM.'},
      {title: 'Reporting takes too much manual work', description: 'Managers need agreed views of activity and pipeline information without rebuilding spreadsheets.'},
    ],
    process: [
      {title: 'Map your sales flow', description: 'Understand lead sources, stages, handoffs and the questions your team needs answered.', output: 'CRM requirements & data map'},
      {title: 'Design the workspace', description: 'Agree on records, permissions, dashboards and the main customer journeys.', output: 'Workspace & workflow plan'},
      {title: 'Build & integrate', description: 'Set up sales rules, dashboards and connections to your existing systems.', output: 'A CRM ready for team review'},
      {title: 'QA Testing', description: 'Check permissions, lead routing and reports with sample records. Retest fixes.', output: 'Verified CRM workflows'},
      {title: 'Migrate & support', description: 'Plan data migration, user onboarding and documentation with support responsibilities agreed.', output: 'Migration & adoption plan'},
    ],
    foundations: [
      {title: 'Clear data structures', description: 'Customer records and relationships mapped around the information your business actually needs.'},
      {title: 'Role-aware access', description: 'Permissions considered for sales teams, managers and other users of customer information.'},
      {title: 'Reliable integration rules', description: 'Data ownership, duplicate handling and synchronization behaviour agreed before connecting systems.'},
      {title: 'Practical team handover', description: 'Documentation and onboarding guidance shaped around the workflows people will use.'},
    ],
    technologyIntro: 'The CRM stack depends on your existing tools, data volume and workflow requirements. We choose the interface, application layer and integrations together.',
    technologies: [
      {label: 'CRM interfaces', names: ['React', 'Next.js', 'TypeScript']},
      {label: 'Business logic', names: ['Node.js', 'Laravel', 'PHP']},
      {label: 'Customer data', names: ['PostgreSQL', 'MySQL', 'Redis']},
      {label: 'Integration & delivery', names: ['Postman', 'Docker', 'GitHub Actions']},
    ],
    faqs: [
      ['What can a custom CRM include?', 'A custom CRM can include lead and contact records, sales pipelines, tasks, reminders, activity history, dashboards and integrations. The exact features are agreed around your sales process, users and reporting needs.'],
      ['Should we choose a custom CRM or an existing platform?', 'We first compare your requirements with the tools you already use and the options available to you. Custom development is worth discussing when important workflows, permissions or integrations cannot be supported well through configuration alone.'],
      ['Can you migrate data from our existing CRM or spreadsheets?', 'We can assess the data sources, formats, quality and access needed for migration. The plan includes field mapping, cleanup rules, validation and the timing of the move before any data is transferred.'],
      ['Can the CRM connect to our website and other business tools?', 'Yes. We can review the APIs and access options for website forms, communication tools and other systems. We agree on which records should move between systems and how updates and errors should be handled.'],
      ['How are CRM permissions handled?', 'We discuss what each user role needs to view, create and change. Permissions are then planned around those responsibilities and tested against the agreed customer data and workflows.'],
      ['Do you help with CRM onboarding and ongoing improvements?', 'Onboarding guidance, documentation and future improvements can be included in the project agreement. We discuss how the team will adopt the CRM and what maintenance and support it will need.'],
      ['What determines the cost of a custom CRM?', 'Data cleanup, permissions and integrations affect the estimate. A list of spreadsheet columns and sales stages helps us plan migration and identify what can wait until a second release.'],
    ],
    related: ['software-development', 'api-integration', 'ai-automation'],
    contactHeading: ['Your sales process.', 'A CRM shaped around it.'],
    contactIntro: 'Share how your team handles leads, customers and follow-ups today. We’ll discuss the workflow, information and integrations a better CRM needs.',
  },
  {
    slug: 'ai-automation', name: 'AI Automation', eyebrow: 'Intelligence with a practical purpose',
    heading: ['AI & Workflow', 'Automation.'], lead: ['Less repetitive work.', 'More useful assistance.'],
    seo: {
      title: 'AI Automation & AI Assistant Development | OrbisNest',
      description: 'Automate invoice processing and customer support with OrbisNest. Build AI assistants that use approved documents and flag uncertain answers for review.',
      summary: summary('AI automation and assistant development', 'We build AI assistants that answer questions from approved documents. For invoice processing, we extract key fields and flag uncertain amounts for staff to check before updating your records.'),
    },
    action: 'Discuss an automation idea',
    benefits: [
      {title: 'Start with a useful task', description: 'Focus on a workflow with clear inputs and goals.'},
      {title: 'Keep people in control', description: 'Plan review, escalation and approval steps.'},
      {title: 'Evaluate before expanding', description: 'Test results against representative examples.'},
    ],
    solutionsHeading: ['Useful assistance.', 'Connected to real work.'],
    solutionsIntro: 'We start with the task and its constraints, then decide where AI, conventional automation or a combination of both can help.',
    solutions: [
      {title: 'Document-aware assistants', description: 'Help teams explore approved information with source-aware responses and access controls considered in the design.', examples: 'Knowledge tools · Search · Source context'},
      {title: 'Document processing', description: 'Extract or classify information from agreed document types, with validation and review paths for uncertain results.', examples: 'Extraction · Classification · Review'},
      {title: 'Workflow automation', description: 'Connect triggers, business rules and actions across your tools to simplify repeatable tasks.', examples: 'Triggers · Rules · Connected actions'},
      {title: 'Internal team assistants', description: 'Prototype focused support for tasks such as finding information, drafting material or preparing structured updates.', examples: 'Team knowledge · Drafting · Summaries'},
      {title: 'AI integrations', description: 'Connect AI capabilities to your existing application or CRM through the interfaces and permissions agreed for the task.', examples: 'Application APIs · CRM · Tool connections'},
      {title: 'Evaluation & iteration', description: 'Define representative examples, review result quality and plan the limits, fallback behaviour and operating considerations.', examples: 'Test cases · Monitoring · Improvements'},
    ],
    fitHeading: ['Find the useful task.', 'Then explore the technology.'],
    fitIntro: ['Not every repetitive task needs AI. We map the inputs, business rules and exceptions before deciding whether a conventional workflow or an AI-assisted step is appropriate.', 'For AI use cases, we discuss data access, result quality and what should happen when the system is uncertain or a person needs to decide.'],
    fit: [
      {title: 'Your team searches the same information repeatedly', description: 'Useful knowledge is available, but finding the right document or answer takes effort.'},
      {title: 'Documents create repetitive handling work', description: 'People spend time extracting, sorting or summarizing information that follows a recognizable pattern.'},
      {title: 'Tools need a more coordinated workflow', description: 'A clear trigger, action and review process could reduce repeated manual handoffs.'},
    ],
    process: [
      {title: 'Choose the use case', description: 'Define the task, inputs, users and the result worth evaluating.', output: 'A focused automation brief'},
      {title: 'Prototype & evaluate', description: 'Test an approach with representative examples and agree on review criteria.', output: 'A reviewed proof of concept'},
      {title: 'Connect & control', description: 'Connect tools and set up permissions, approvals and fallback steps.', output: 'An integrated workflow to review'},
      {title: 'QA Testing', description: 'Check outputs against agreed examples and verify when a person must step in.', output: 'Reviewed outputs & exceptions'},
      {title: 'Release & refine', description: 'Plan monitoring, feedback and updates around the limits of the application.', output: 'An evaluation & support plan'},
    ],
    foundations: [
      {title: 'A defined purpose', description: 'A specific task, clear boundaries and a shared understanding of what a useful result looks like.'},
      {title: 'Considered data access', description: 'Approved sources, permissions and provider data handling discussed before implementation.'},
      {title: 'Human review where needed', description: 'Escalation, approvals and fallback paths planned around the consequences of the task.'},
      {title: 'Evaluation over assumptions', description: 'Representative examples and ongoing feedback used to assess how the workflow behaves.'},
    ],
    technologyIntro: 'Models, frameworks and automation tools are selected around the task, data access, hosting and evaluation needs. The final approach is agreed during discovery.',
    technologies: [
      {label: 'AI & orchestration', names: ['OpenAI', 'LangChain', 'Python']},
      {label: 'Connected workflows', names: ['n8n', 'Node.js', 'TypeScript']},
      {label: 'Data & retrieval', names: ['PostgreSQL', 'MongoDB', 'Redis']},
      {label: 'Hosting & delivery', names: ['Docker', 'AWS', 'GitHub Actions']},
    ],
    faqs: [
      ['What types of AI automation can OrbisNest help with?', 'We can discuss document-aware assistants, information extraction, classification, internal team tools and workflows connected to your business systems. We start with a focused task and assess whether AI or conventional automation is the better fit.'],
      ['Do we need AI for every automation project?', 'No. Clear business rules and repeatable inputs may be better handled with standard automation. We compare the task requirements, exceptions and review needs before choosing an approach.'],
      ['Can an AI assistant use our company documents?', 'We can explore an assistant that uses approved documents or knowledge sources. Access permissions, document preparation, retrieval behaviour and how responses refer to sources are discussed as part of the design.'],
      ['How do you evaluate AI output quality?', 'We agree on representative examples and review criteria for the task. Evaluation can consider answer usefulness, extraction quality, failure cases, latency and operating cost before the workflow is expanded.'],
      ['How do you handle sensitive information in an AI workflow?', 'We discuss the information the workflow needs, who can access it, the providers involved and the hosting requirements. Data handling and security responsibilities are agreed before implementation.'],
      ['Can people approve actions before an automation runs?', 'Yes. Approval steps, escalation paths and manual fallback options can be included where the task requires them. We agree on which actions can run automatically and which need a person to review.'],
      ['How do you estimate an AI automation project?', 'We separate the cost of building and testing the workflow from ongoing usage. Document volume, model choice and the number of cases that need human review all affect running costs.'],
    ],
    related: ['api-integration', 'software-development', 'crm-development'],
    contactHeading: ['A repetitive task.', 'A useful place to start.'],
    contactIntro: 'Tell us what your team repeats, which tools are involved and where a person needs to stay in control. We’ll explore a practical automation approach.',
  },
  {
    slug: 'mobile-app-development', name: 'Mobile App Development', eyebrow: 'Useful experiences, on the move',
    heading: ['Mobile App', 'Development.'], lead: ['Made for your users.', 'Ready for everyday use.'],
    seo: {
      title: 'Mobile App Development Services | OrbisNest',
      description: 'Build Android and iOS apps for customers or field teams. OrbisNest plans offline access, API integration, device testing and app store releases.',
      summary: summary('mobile app development', 'We build Android and iOS apps for customers and field teams. A driver can record a delivery offline, for example, and sync it with your dispatch system when coverage returns.'),
    },
    action: 'Discuss your app idea',
    benefits: [
      {title: 'Focused on everyday journeys', description: 'Plan the tasks people need on mobile.'},
      {title: 'Connected to your systems', description: 'Accounts, data and APIs designed together.'},
      {title: 'Tested for the target devices', description: 'Agree on platform and device coverage.'},
    ],
    solutionsHeading: ['Your service, closer.', 'Your team, connected.'],
    solutionsIntro: 'A mobile app should make a useful task easier on the device people already have. We plan the features around that purpose.',
    solutions: [
      {title: 'Customer mobile apps', description: 'Bring key services, account information and customer interactions into a focused mobile experience.', examples: 'Customer accounts · Services · Requests'},
      {title: 'Internal business apps', description: 'Support field teams and internal operations with mobile access to the information and actions they need.', examples: 'Field work · Team tools · Updates'},
      {title: 'Cross-platform development', description: 'Explore a shared codebase for Android and iOS where it fits the features, device needs and project scope.', examples: 'Flutter · React Native · Shared code'},
      {title: 'App UI/UX design', description: 'Map the main tasks, navigation and interaction patterns before building the application.', examples: 'User flows · Prototypes · Mobile UI'},
      {title: 'Backend & API connections', description: 'Connect accounts, business data, notifications and other services through a planned backend and APIs.', examples: 'Accounts · APIs · Data synchronization'},
      {title: 'App improvements & support', description: 'Review an existing mobile app and plan targeted changes, new features or a staged rebuild.', examples: 'App reviews · New features · Releases'},
    ],
    fitHeading: ['A mobile experience', 'with a clear reason to exist.'],
    fitIntro: ['We begin with what users need to accomplish on mobile and why an app is the right format for that task.', 'Platform requirements, device capabilities, connectivity and distribution all shape the plan. We discuss those choices before choosing the implementation.'],
    fit: [
      {title: 'Customers need a focused service experience', description: 'People return to the same tasks and could benefit from a dedicated mobile journey.'},
      {title: 'Your team works away from a desk', description: 'Field or operational teams need practical access to records, requests or updates on mobile.'},
      {title: 'An existing app needs a better direction', description: 'Usability, integrations or changing device requirements have created gaps worth addressing.'},
    ],
    process: [
      {title: 'Define the app', description: 'Map users, tasks, platforms, device features and backend requirements.', output: 'App scope & platform brief'},
      {title: 'Prototype the journeys', description: 'Review navigation and key screens before development begins.', output: 'A mobile experience plan'},
      {title: 'App development', description: 'Build the screens, device features and integrations for each platform.', output: 'An app build for review'},
      {title: 'QA Testing', description: 'Test key tasks on target devices, check error handling and retest fixes.', output: 'Verified app journeys'},
      {title: 'Release & support', description: 'Prepare distribution, documentation and store submission support where agreed.', output: 'Release & maintenance plan'},
    ],
    foundations: [
      {title: 'Platform-aware design', description: 'Navigation and interactions considered around the expectations of your target mobile users.'},
      {title: 'Connected app data', description: 'Authentication, synchronization and error states planned with the backend.'},
      {title: 'Device-focused checks', description: 'Testing scoped around supported platforms, screen sizes and important device features.'},
      {title: 'A considered release', description: 'Distribution requirements, app store review and future updates discussed in the delivery plan.'},
    ],
    technologyIntro: 'We choose the mobile approach around your platforms, device capabilities and backend. Shared code and platform-specific needs are considered together.',
    technologies: [
      {label: 'App frameworks', names: ['Flutter', 'React Native', 'TypeScript']},
      {label: 'Mobile platforms', names: ['Android', 'iOS', 'Firebase']},
      {label: 'Backend services', names: ['Node.js', 'Laravel', 'Python']},
      {label: 'Design & delivery', names: ['Figma', 'Postman', 'GitHub Actions']},
    ],
    faqs: [
      ['Do you develop apps for both Android and iOS?', 'We can discuss Android and iOS requirements and assess a cross-platform approach using Flutter or React Native. The choice depends on the app features, device capabilities, performance needs and project scope.'],
      ['Should we build a mobile app or a responsive website?', 'We compare the user tasks, repeat usage, device features, connectivity and distribution requirements. A responsive website may be sufficient for some journeys, while others benefit from a dedicated app.'],
      ['Can the app connect to our existing business software?', 'Yes. We can review the APIs, authentication and data access available in your existing systems, then plan the app connections and synchronization behaviour around them.'],
      ['Can the app work with limited connectivity?', 'Offline or intermittent connectivity can be considered during planning. We discuss which data and actions need to work without a connection and how changes should synchronize when connectivity returns.'],
      ['Do you help with app store submissions?', 'Release preparation and submission support can be included in the project scope. Developer account access, listing content and store requirements are discussed in advance. Store approval is controlled by the platform providers.'],
      ['What determines the app development cost and timeline?', 'A connected booking app and an offline field app need different testing plans. Share the first user journey, supported devices and available APIs so we can estimate design, development, device testing and store submission.'],
    ],
    related: ['ui-ux-design', 'api-integration', 'maintenance-support'],
    contactHeading: ['Your next app.', 'An experience worth using.'],
    contactIntro: 'Share who the app is for, the tasks it needs to support and the platforms or device features that matter to your project.',
  },
  {
    slug: 'ui-ux-design', name: 'UI/UX Design', eyebrow: 'Clarity in every interaction',
    heading: ['UI/UX &', 'Product Design.'], lead: ['Complex ideas.', 'Clearer experiences.'],
    seo: {
      title: 'UI/UX & Product Design Services | OrbisNest',
      description: 'Test a website or mobile app before development. OrbisNest designs user flows, wireframes, interactive prototypes and reusable UI components.',
      summary: summary('UI/UX and product design', 'We test clickable prototypes of tasks such as booking a visit or completing checkout. Your developers get reusable components and designs for loading, error and success states.'),
    },
    action: 'Discuss your design project',
    benefits: [
      {title: 'Start with the user journey', description: 'Understand the tasks behind the screens.'},
      {title: 'Review before development', description: 'Explore ideas through layouts and prototypes.'},
      {title: 'Keep the experience consistent', description: 'Reusable patterns for design and handover.'},
    ],
    solutionsHeading: ['Design that clarifies.', 'Experiences that connect.'],
    solutionsIntro: 'We work from the task outward, shaping navigation, content and interaction patterns around the people using your product.',
    solutions: [
      {title: 'UX discovery & journeys', description: 'Understand audiences, goals and key tasks, then map the paths users need through the product.', examples: 'User needs · Task flows · Journey maps'},
      {title: 'Wireframes & structure', description: 'Explore page layouts and information hierarchy before committing to detailed visual design.', examples: 'Navigation · Layouts · Content hierarchy'},
      {title: 'Interface design', description: 'Create responsive screens with a coherent visual language, clear states and readable content.', examples: 'Web UI · App screens · Interaction states'},
      {title: 'Interactive prototypes', description: 'Connect the important screens into a reviewable experience that helps discuss flows and decisions.', examples: 'Clickable flows · Reviews · Validation'},
      {title: 'Design systems', description: 'Define reusable components, typography, spacing and interaction patterns to support consistent product design.', examples: 'Components · Tokens · Usage guidance'},
      {title: 'Product redesigns', description: 'Review an existing experience and plan practical changes to navigation, usability or visual consistency.', examples: 'UX reviews · UI improvements · Handover'},
    ],
    fitHeading: ['Make the complex', 'easier to move through.'],
    fitIntro: ['A useful interface makes the next action understandable. We look at the user task, the information needed and the decisions that shape each screen.', 'For new products and redesigns, early reviews help clarify the direction before the experience moves into development.'],
    fit: [
      {title: 'Users struggle to complete important tasks', description: 'Navigation, terminology or interaction patterns create unnecessary uncertainty.'},
      {title: 'Your product has grown inconsistent', description: 'Screens and features need shared components, typography and behaviour.'},
      {title: 'An idea needs to become reviewable', description: 'Your team needs wireframes or a prototype to discuss the product before building it.'},
    ],
    process: [
      {title: 'Understand the task', description: 'Review users, business goals, existing screens and the product context.', output: 'Experience brief & priorities'},
      {title: 'Map & wireframe', description: 'Plan information, navigation and the main user journeys.', output: 'Flows & structural layouts'},
      {title: 'Design & prototype', description: 'Connect the key screens into a prototype for review.', output: 'Reviewable UI & prototype'},
      {title: 'QA Testing', description: 'Check navigation, contrast, screen sizes and component states in the prototype.', output: 'Checked design & interaction states'},
      {title: 'Refine & hand over', description: 'Incorporate agreed feedback and prepare components and implementation guidance.', output: 'Design files & handover notes'},
    ],
    foundations: [
      {title: 'Purpose behind the screen', description: 'Content and interactions organized around what users need to understand or accomplish.'},
      {title: 'Readable, accessible choices', description: 'Typography, contrast, focus states and interaction clarity considered in the design.'},
      {title: 'A consistent visual system', description: 'Shared components and design tokens that connect the experience across screens.'},
      {title: 'A practical developer handover', description: 'States, responsive behaviour and reusable patterns discussed with implementation in mind.'},
    ],
    technologyIntro: 'Design files and prototypes are shaped around your review process. Handover considers the web or mobile technologies your implementation team will use.',
    technologies: [
      {label: 'Design & collaboration', names: ['Figma', 'Jira', 'GitHub']},
      {label: 'Web handover', names: ['React', 'HTML5', 'CSS3']},
      {label: 'Mobile handover', names: ['Flutter', 'React Native', 'Android']},
    ],
    faqs: [
      ['What is included in a UI/UX design project?', 'The scope may include UX discovery, user journeys, wireframes, interface design, interactive prototypes, a design system and developer handover. We agree on the screens, flows and deliverables before work begins.'],
      ['Can you design a product before development starts?', 'Yes. Wireframes and prototypes help turn an idea into a reviewable experience. We use them to discuss structure, content and user flows before detailed implementation.'],
      ['Can you improve the design of an existing application?', 'Yes. We can review important journeys, identify usability or consistency issues and agree on targeted improvements or a broader redesign.'],
      ['Will the designs cover mobile and desktop?', 'Responsive layouts and relevant interaction states can be included in scope. We agree on the target screen sizes, platforms and key pages or screens at the start.'],
      ['Do you create design systems and reusable components?', 'We can define typography, colors, spacing, components and usage guidance for a consistent product. The depth of the design system depends on your product and implementation needs.'],
      ['How are design files handed over to developers?', 'We agree on the design files, reusable components, states and implementation notes needed for handover. Responsive behaviour and any open design decisions are reviewed with the development team.'],
      ['How is a UI/UX design project priced?', 'We estimate the number of user journeys, screen states and testing rounds. A checkout flow, for example, needs designs for a declined payment and an empty basket as well as a successful order.'],
    ],
    related: ['web-development', 'mobile-app-development', 'software-development'],
    contactHeading: ['Your product idea.', 'A clearer experience.'],
    contactIntro: 'Tell us about the people using your product, the journeys that matter and the design questions you want to resolve.',
  },
  {
    slug: 'api-integration', name: 'API Integration', eyebrow: 'Your systems, in conversation',
    heading: ['API', 'Integration.'], lead: ['Connect the tools.', 'Coordinate the work.'],
    seo: {
      title: 'API Integration & Development Services | OrbisNest',
      description: 'Connect your CRM, website and order systems with REST APIs and webhooks. OrbisNest helps plan data mapping, retries and duplicate prevention.',
      summary: summary('API integration and development', 'We connect websites, payment providers and CRMs with REST APIs and webhooks. We plan how to retry failed updates without creating duplicate orders or customer records.'),
    },
    action: 'Discuss your integration',
    benefits: [
      {title: 'Clear system responsibilities', description: 'Agree on which tools own and share each record.'},
      {title: 'Less repeated data handling', description: 'Connect information across your workflows.'},
      {title: 'Plan for errors and change', description: 'Validation, retries and visibility considered early.'},
    ],
    solutionsHeading: ['Separate tools.', 'A connected workflow.'],
    solutionsIntro: 'We map the information that needs to move, the rules around it and the interfaces each system makes available.',
    solutions: [
      {title: 'Business system integration', description: 'Connect CRM, operations and other business tools around the data and events your team depends on.', examples: 'CRM · Operations tools · Data exchange'},
      {title: 'Custom API development', description: 'Create application interfaces with clear contracts, validation and access rules for the agreed use cases.', examples: 'REST APIs · Contracts · Access control'},
      {title: 'Webhooks & event flows', description: 'Plan event-driven connections that trigger the right actions when a record or business event changes.', examples: 'Events · Triggers · Connected actions'},
      {title: 'Data synchronization', description: 'Define field mapping, update rules and conflict handling for information shared across systems.', examples: 'Mapping · Sync rules · Reconciliation'},
      {title: 'Third-party service connections', description: 'Assess provider APIs and connect the payment, communication or other services agreed for your application.', examples: 'Provider APIs · Authentication · Limits'},
      {title: 'Integration reviews & support', description: 'Review an existing connection and plan improvements to error handling, documentation or compatibility.', examples: 'Diagnostics · Monitoring · API changes'},
    ],
    fitHeading: ['Let information move', 'with a clear plan.'],
    fitIntro: ['An integration is more than a connection. It needs a shared understanding of data ownership, business rules and what happens when something changes or fails.', 'We review the available interfaces and constraints before agreeing on the flow, responsibilities and rollout.'],
    fit: [
      {title: 'Teams enter the same information repeatedly', description: 'Records move manually between your website, CRM or operational tools.'},
      {title: 'Updates do not reach the right system', description: 'A clearer event or synchronization flow could keep teams working from the right information.'},
      {title: 'An existing connection needs attention', description: 'Errors, API changes or unclear data mapping are making a workflow difficult to maintain.'},
    ],
    process: [
      {title: 'Map the systems', description: 'Review APIs, access, data owners, provider limits and the business workflow.', output: 'System & integration map'},
      {title: 'Agree the contracts', description: 'Define fields, events, authentication, error handling and synchronization rules.', output: 'An integration specification'},
      {title: 'Build & connect', description: 'Connect the systems and implement field mappings and sync rules.', output: 'A working integration to review'},
      {title: 'QA Testing', description: 'Test data accuracy, failed requests and retries to prevent duplicate records.', output: 'Verified integration flows'},
      {title: 'Release & observe', description: 'Plan rollout, monitoring, documentation and responses to provider changes.', output: 'An operating & support plan'},
    ],
    foundations: [
      {title: 'Explicit data contracts', description: 'Field definitions, ownership and update behaviour documented around the connected systems.'},
      {title: 'Considered authentication', description: 'Credential handling and access permissions planned for the integration.'},
      {title: 'Failure paths included', description: 'Validation, retries, duplicate events and error reporting considered in the design.'},
      {title: 'Visibility after release', description: 'Logs, monitoring and maintenance responsibilities agreed for the workflow.'},
    ],
    technologyIntro: 'The implementation depends on the systems and interfaces involved. We discuss runtimes, data storage, testing tools and hosting around those constraints.',
    technologies: [
      {label: 'API runtimes', names: ['Node.js', 'Python', 'Laravel']},
      {label: 'Data & queues', names: ['PostgreSQL', 'MySQL', 'Redis']},
      {label: 'Testing & delivery', names: ['Postman', 'GitHub', 'Docker']},
      {label: 'Cloud platforms', names: ['AWS', 'Google Cloud', 'Azure']},
    ],
    faqs: [
      ['What is an API integration?', 'An API integration allows applications to exchange information or trigger actions through defined interfaces. It can connect tools such as a website, CRM, payment service or internal application.'],
      ['Can any two business systems be integrated?', 'It depends on the APIs, export options, access permissions and limits of each system. We review those capabilities before agreeing on what can be connected and how the data should move.'],
      ['Do you build custom APIs as well as connect existing ones?', 'Yes. We can discuss custom application APIs as well as integrations with existing provider APIs. The scope includes the required contracts, validation, access rules and documentation.'],
      ['How do you handle failed requests and duplicate events?', 'We plan failure handling around the workflow. This can include validation, retries, duplicate detection, reconciliation and alerts, depending on the systems involved and the consequences of a missed or repeated action.'],
      ['Can integrations update information in real time?', 'Update timing depends on provider support, webhooks, polling limits and the application requirements. We agree on the expected freshness of information and the method each connection can support.'],
      ['Who maintains the integration when a provider changes its API?', 'Maintenance responsibilities are defined in the project agreement. We discuss monitoring, provider change notices, documentation and the process for updating or testing a connection.'],
      ['What affects API integration costs?', 'A one-way lead transfer usually takes less work than keeping two systems in sync. API documentation, data volume, access to a test environment and rules for conflicting updates help us estimate the work.'],
    ],
    related: ['crm-development', 'ai-automation', 'software-development'],
    contactHeading: ['Your business tools.', 'A more connected workflow.'],
    contactIntro: 'Share the systems you use, the information that needs to move and the manual handoffs you want to improve.',
  },
  {
    slug: 'maintenance-support', name: 'Maintenance & Support', eyebrow: 'Care for what comes next',
    heading: ['Maintenance', '& Support.'], lead: ['Keep the product useful.', 'Plan the next improvement.'],
    seo: {
      title: 'Software Maintenance & Support Services | OrbisNest',
      description: 'Get software maintenance and support for existing websites and apps. Plan bug fixes, performance checks, backups and releases with OrbisNest.',
      summary: summary('software maintenance and support', 'We review your code and recent incidents, prioritise fixes and plan releases. Together we agree on monitoring, backup checks and response times for your website or app.'),
    },
    action: 'Discuss application support',
    benefits: [
      {title: 'A clear starting assessment', description: 'Understand the application before changing it.'},
      {title: 'Priorities you can review', description: 'Agree on issues, improvements and ownership.'},
      {title: 'A considered release plan', description: 'Test changes and prepare the next update.'},
    ],
    solutionsHeading: ['Care for the application.', 'Clarity for the team.'],
    solutionsIntro: 'Support works best when responsibilities and priorities are clear. We discuss the current product, the issues that matter and the changes it needs next.',
    solutions: [
      {title: 'Application assessment', description: 'Review the architecture, dependencies, deployment setup and available documentation before agreeing on work.', examples: 'System review · Dependencies · Priorities'},
      {title: 'Bug fixes & issue handling', description: 'Investigate reported problems and plan fixes around reproducible behaviour and business impact.', examples: 'Triage · Reproduction · Fix validation'},
      {title: 'Performance improvements', description: 'Review agreed slow or resource-heavy workflows and identify changes that can be measured and tested.', examples: 'Profiling · Query reviews · Optimization'},
      {title: 'Dependency & platform updates', description: 'Plan compatible software updates with impact assessment, testing and release considerations.', examples: 'Dependencies · Compatibility · Testing'},
      {title: 'Feature enhancements', description: 'Extend an existing product through focused improvements and releases aligned with your priorities.', examples: 'New features · Workflow changes · Releases'},
      {title: 'Documentation & handover', description: 'Improve the operating notes, configuration guidance and ownership information the application needs.', examples: 'Runbooks · Configuration · Team handover'},
    ],
    fitHeading: ['Your product evolves.', 'Its care should have a plan.'],
    fitIntro: ['Applications change as users, dependencies and business requirements evolve. We start by understanding the current system and the access needed to work on it responsibly.', 'The support scope, response expectations and release process are agreed around your product. We do not assume every application needs the same arrangement.'],
    fit: [
      {title: 'Recurring issues are slowing the team down', description: 'You need a clearer way to investigate, prioritize and validate fixes.'},
      {title: 'The application needs its next improvement', description: 'Business requirements have changed and the product needs focused updates.'},
      {title: 'Ownership and documentation need clarity', description: 'Your team needs a better understanding of how the application is maintained and released.'},
    ],
    process: [
      {title: 'Review the system', description: 'Understand architecture, access, deployment, dependencies and current issues.', output: 'Application assessment'},
      {title: 'Agree the priorities', description: 'Define the support scope, response expectations and improvement backlog.', output: 'An agreed support plan'},
      {title: 'Implement fixes', description: 'Trace issues to their cause and make the agreed changes.', output: 'Reviewed changes for release'},
      {title: 'QA Testing', description: 'Reproduce the original issues, verify fixes and run regression checks.', output: 'Verified fixes & regression results'},
      {title: 'Release & review', description: 'Prepare updates, documentation and a review of the next priorities.', output: 'Release notes & next steps'},
    ],
    foundations: [
      {title: 'Understand before changing', description: 'A review of the application, access and operating context before committing to changes.'},
      {title: 'Explicit responsibilities', description: 'Support scope, working hours and response expectations defined in the agreement.'},
      {title: 'Tested, reviewable updates', description: 'Changes checked against the affected journeys and released through an agreed process.'},
      {title: 'Useful operating knowledge', description: 'Documentation and handover notes that help the team understand the product.'},
    ],
    technologyIntro: 'Support depends on the stack, source access and current state of the application. We assess the tools involved before agreeing on an ongoing arrangement.',
    technologies: [
      {label: 'Web applications', names: ['React', 'Next.js', 'Angular']},
      {label: 'Application runtimes', names: ['Node.js', 'Python', 'PHP']},
      {label: 'Databases', names: ['PostgreSQL', 'MySQL', 'MongoDB']},
      {label: 'Release & operations', names: ['Docker', 'GitHub Actions', 'Linux']},
    ],
    faqs: [
      ['What does software maintenance and support include?', 'The scope can include application assessment, issue investigation, bug fixes, dependency updates, performance improvements, feature enhancements and documentation. Responsibilities and priorities are agreed for the specific application.'],
      ['Can you support an application built by another team?', 'We can assess the application, technology stack, source access, documentation and deployment setup. That review helps determine the work and support arrangement we can reasonably take on.'],
      ['How are support hours and response expectations agreed?', 'Working hours, response expectations and escalation responsibilities are discussed and agreed before support begins. The arrangement is shaped around the application, business priorities and the scope of support.'],
      ['How are bug fixes and improvements prioritized?', 'We review the impact, reproducibility, urgency and dependencies of each issue or request. Priorities and release plans are then agreed with your team.'],
      ['Can maintenance include new features?', 'Yes. Focused feature enhancements can be planned alongside maintenance. We agree on the scope, testing and delivery approach so that ongoing support and new development have clear priorities.'],
      ['What access do you need to assess an existing application?', 'The review may require source code, dependency information, deployment documentation and appropriate access to a non-production environment. We discuss the minimum access needed and how it should be managed before starting.'],
      ['Should we choose ongoing support or a one-time fix?', 'A specific defect with clear steps to reproduce it can suit a fixed scope. For regular releases or ongoing monitoring, agree on support hours, response targets and a monthly workload before comparing costs.'],
    ],
    related: ['software-development', 'api-integration', 'web-development'],
    contactHeading: ['Your existing application.', 'A clearer plan for its future.'],
    contactIntro: 'Tell us what the application does, where it needs attention and what your team needs from ongoing maintenance and support.',
  },
];

export function getServiceDetail(slug: string) {
  return serviceDetails.find(service => service.slug === slug);
}

const catalogDescriptions: Record<string, string> = {
  'software-development': 'Build a SaaS platform or internal tool around your team’s tasks, approvals and reports.',
  'web-development': 'Give customers a place to book, shop or manage their account on any device.',
  'crm-development': 'Keep leads, sales conversations and follow-up tasks in one shared workspace.',
  'ai-automation': 'Extract details from documents, draft replies and flag exceptions for human review.',
  'mobile-app-development': 'Put bookings, orders and field updates in a mobile app for customers or staff.',
  'ui-ux-design': 'Test how people use your product with interactive prototypes before development.',
  'api-integration': 'Sync orders, inventory and customer records across your existing business tools.',
  'maintenance-support': 'Fix bugs, improve performance and plan updates for a live website or application.',
};

export const serviceCatalog = [
  {slug: 'software-development', name: softwareServiceName, seo: softwareSeo},
  ...serviceDetails.map(({slug, name, seo}) => ({slug, name, seo})),
].map(service => ({...service, description: catalogDescriptions[service.slug] ?? service.seo.summary}));

export const servicesOverviewSeo = {
  title: 'Software Development, Design & AI Services | OrbisNest',
  description: 'Explore custom software, website and mobile app development, CRM, UI/UX design, AI automation, API integration and ongoing support from OrbisNest.',
  summary: `OrbisNest builds websites, mobile apps and custom software${serviceAreaText ? ' for teams in ' + serviceAreaText : ''}. We connect your tools, automate tasks and support you after launch.`,
};
