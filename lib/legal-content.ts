export type PolicySlug = 'privacy-policy' | 'terms';

type PolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  points?: {label: string; text: string}[];
};

type Policy = {
  title: string;
  description: string;
  updated: string;
  introduction: string;
  sections: PolicySection[];
  contact: {title: string; message: string; subject: string};
};

export const policies: Record<PolicySlug, Policy> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'Learn how OrbisNest Technologies handles website visits, project inquiries and contact details, and how to request access, correction or deletion.',
    updated: '2026-12-17',
    introduction: 'How OrbisNest Technologies handles your information when you browse our website, apply for a job or discuss a project with us.',
    sections: [
      {
        id: 'information',
        title: 'Information we collect',
        paragraphs: ['The information we receive depends on how you use the site. You can browse our services, portfolio and articles without creating an account.'],
        points: [
          {label: 'Website visits', text: 'Our hosting provider may log your IP address, browser, requested URL, visit time and response status when it serves a page.'},
          {label: 'Email and calls', text: 'When you contact us, we may receive your name, work email, phone number, company and the details you share about your project.'},
          {label: 'Project discussions', text: 'We may keep correspondence, proposals and files you send to explain your requirements, budget or schedule.'},
        ],
      },
      {
        id: 'inquiry',
        title: 'How the inquiry forms work',
        paragraphs: [
          'When you select “Send inquiry”, your browser sends your name, work email and message to our website server. Project inquiries include your selected service and engagement preference. Developer inquiries include any role, skill, team size, engagement model and preferred start you choose. If you include a phone number, we also receive the number and its country code.',
          'Our server checks the form and sends your inquiry to the OrbisNest team through our email provider. The form does not save a separate database copy of your message. To limit spam, the server temporarily counts requests using a hashed version of your email address.',
          'Please use examples with identifying details removed. Keep passwords, API keys, payment details and patient or student records out of your inquiry. If we need access to a system, we’ll agree on a suitable way to share it with you.',
        ],
      },
      {
        id: 'applications',
        title: 'Job applications',
        paragraphs: [
          'When you apply, we receive the position, your name, contact details, city, experience, skills, employment details, salary expectations, availability and PDF resume. We also receive any current salary, profile links and additional information you choose to provide.',
          'We use this information to assess your application and contact you about the role. Our website checks the application in memory and sends it as an email with your resume attached. We do not keep a separate application database or save resumes on the website. We temporarily count submissions using a hashed email address to limit spam.',
          'Our recruitment team handles your application in our mailbox. We keep recruitment correspondence for as long as needed for the hiring process and any related obligations. Please leave identity documents, bank details and unrelated personal information out of your resume. You can use the contact details below to withdraw your application or request deletion.',
        ],
      },
      {
        id: 'use',
        title: 'How we use information',
        paragraphs: [
          'We use your contact details and project brief to reply, arrange a call, assess the work and prepare a proposal. We use technical logs to investigate errors, prevent misuse and keep the site available.',
          'For work on a website, mobile app, CRM, AI assistant or other software, the project agreement and any data processing terms describe how we handle client systems and end-user data. If you use a product we built for a client, contact the organisation that operates it about your account.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and search history',
        paragraphs: [
          'If you allow analytics, we use Google Tag Manager and Google Analytics to measure visits and successful project inquiries, developer inquiries and job applications. Google receives usage and device information and may set analytics cookies. Our conversion events contain only the type of submission. We store your choice in your browser. You can decline or withdraw consent through Cookie settings in the footer.',
          'Blog searches and filters run in your browser. The search words, topic or selected service can appear in a page URL, browser history, shared links and server logs when the page loads. Avoid putting private information in searches.',
        ],
      },
      {
        id: 'sharing',
        title: 'Who may receive information',
        paragraphs: [
          'Team members working on your request may use the information you send. Hosting, email and telephone providers process information to deliver their services. Depending on the provider, this can happen outside India.',
          'We may share relevant records with professional advisers or authorities when required by law or necessary to resolve a dispute. Links to client websites and other resources take you to services with their own privacy policies.',
        ],
      },
      {
        id: 'retention',
        title: 'Storage and security',
        paragraphs: [
          'We keep inquiry records for as long as needed to respond and follow up. If you become a client, we may need to retain relevant records for the project, support, accounting, legal obligations or disputes. Hosting and email providers may keep logs or backup copies on their own schedules.',
          'We limit access to people who need the information for their work. No method of sending or storing information is completely secure. If you sent sensitive information by mistake, contact us promptly without repeating it.',
        ],
      },
      {
        id: 'choices',
        title: 'Your privacy choices',
        paragraphs: [
          'You can ask what personal information we hold about you, request a correction or deletion, or raise a concern about its use. Where we rely on your consent, you can withdraw it for future use. This may limit our ability to continue a discussion or provide a requested service.',
          'We may ask for enough information to verify your identity and locate the relevant records. If we need to keep certain records under applicable law, we’ll explain the reason. We’ll update the date on this page when our practices change.',
        ],
      },
    ],
    contact: {
      title: 'Privacy requests and concerns',
      message: 'Email us from the address you used to contact us. Include the approximate date of your inquiry and what you would like us to review, correct or delete.',
      subject: 'Privacy request',
    },
  },
  terms: {
    title: 'Terms of Use',
    description: 'Read the OrbisNest Technologies website terms for using our articles and portfolio, requesting a quote and engaging our design and development services.',
    updated: '2026-12-17',
    introduction: 'These terms cover your use of the OrbisNest Technologies website, including our guides, portfolio and project inquiry tools.',
    sections: [
      {
        id: 'website',
        title: 'Using our website',
        paragraphs: [
          'By using this website, you agree to these terms. You can explore our work, share links to our pages and contact us about a project. If you act for a business, make sure you have permission to share its information.',
          'Our articles, examples and service descriptions provide general information. Check that any approach suits your systems, industry requirements and circumstances before relying on it.',
        ],
      },
      {
        id: 'acceptable-use',
        title: 'Acceptable use',
        paragraphs: ['Please use the site lawfully and respect the rights of other visitors, our clients and our team.'],
        points: [
          {label: 'Protect the site', text: 'Do not disrupt access, bypass security controls, upload malicious material or attempt to access private systems.'},
          {label: 'Respect others', text: 'Do not impersonate someone, send spam or provide confidential or personal information you have no right to share.'},
          {label: 'Share safely', text: 'Use anonymised examples for a first conversation. Arrange access to test environments or private files with our team separately.'},
        ],
      },
      {
        id: 'inquiries',
        title: 'Inquiries and estimates',
        paragraphs: [
          'Use the inquiry form to send your requirements to OrbisNest or contact us directly. Sending an inquiry does not place an order, reserve a developer or commit either party to a project.',
          'Estimates depend on the requirements, integrations, available content and access you describe. A change in scope may affect the cost or delivery date. The accepted proposal or agreement sets out the commitments for your project.',
        ],
      },
      {
        id: 'services',
        title: 'Client projects and support',
        paragraphs: [
          'We provide custom software, website and mobile app development, CRM systems, UI/UX design, AI automation, API integration, maintenance and support. The agreement for your engagement governs the work, including any dedicated developer arrangement.',
        ],
        points: [
          {label: 'Scope and delivery', text: 'Confirm deliverables, milestones, fees, payment terms, review periods, testing and acceptance criteria in writing before work starts.'},
          {label: 'Access and approvals', text: 'Agree who supplies content, licences, test data, credentials and sign-off. Delays in these inputs can affect the schedule.'},
          {label: 'After launch', text: 'Check the agreed coverage for hosting, fixes, updates and ongoing support. Additional features and changes may need a separate estimate.'},
        ],
      },
      {
        id: 'ownership',
        title: 'Content and ownership',
        paragraphs: [
          'OrbisNest or its licensors own the original website text, design, graphics and code. You may read, print or save pages for personal or internal business reference. Please obtain permission before republishing, selling or adapting our materials, except where the law allows otherwise.',
          'Client names, logos and product screenshots belong to their respective owners. A portfolio example gives you no rights to that client’s work. Your project agreement governs ownership and reuse of deliverables, subject to applicable third-party and open-source licences.',
        ],
      },
      {
        id: 'external-services',
        title: 'External services and AI',
        paragraphs: [
          'Portfolio links and article references may open independent websites. Their operators control their content, availability, privacy practices and terms.',
          'Projects may depend on hosting, app stores, APIs or AI providers. Their pricing, policies and features can change. Review AI-generated results for accuracy before using them, especially where a decision affects a customer or employee.',
        ],
      },
      {
        id: 'liability',
        title: 'Liability and applicable law',
        paragraphs: [
          'We aim to keep the site accurate and available, but errors and interruptions can occur. Past project examples do not guarantee a particular commercial result. To the extent permitted by law, we exclude liability for indirect or consequential losses arising from using this website.',
          'Indian law governs these website terms, subject to any mandatory protections that apply to you. Nothing here limits rights or remedies that cannot legally be excluded. For client work, the terms of the applicable project agreement take priority.',
          'We may update these terms as the website changes. The date above identifies the latest version.',
        ],
      },
    ],
    contact: {
      title: 'Questions about these terms',
      message: 'Contact us about website use, permission to reuse material or a concern about a page. Include the page link and a brief description so we can review it.',
      subject: 'Website terms inquiry',
    },
  },
};
