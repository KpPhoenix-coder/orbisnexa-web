import {hireLabel, hireSlug} from './hiring';

export const hiring = {
  slug: hireSlug,
  name: hireLabel,
  seo: {
    title: 'Hire Dedicated Developers in India',
    description: 'Hire web, mobile app, backend and AI developers in India with OrbisNest Technologies. Choose a developer or a dedicated team for your project.',
    summary: 'Hire a Laravel developer to connect your APIs, a Flutter developer to build your mobile app or a dedicated team for a product release. Our Ahmedabad team works in your repository and joins your sprint reviews.',
  },
  faqs: [
    ['Can I hire one developer for an existing project?',
      'Yes. Tell us which parts of your application need work, what your team already handles and which tools you use. For example, a Laravel developer can take on a new API while your frontend team builds the screens.'],
    ['How much does it cost to hire a dedicated developer?',
      'The estimate depends on the role, experience needed, time commitment and length of the engagement. Share your first milestone and expected workload so we can propose a team size, billing model and cost for review.'],
    ['How soon can a developer start?',
      'We check availability against the skills and working hours you need. We agree on a start date once we have confirmed the role, scope and access needed for the first task.'],
    ['Can developers work in our time zone and use our tools?',
      'Share your time zone, meeting schedule and preferred hours for live collaboration. We agree on overlap, how to report progress and who reviews changes in your repository and project tracker before work starts.'],
    ['Who owns the source code and how is access managed?',
      'The project agreement defines ownership, confidentiality and any third-party licences. We agree on repository access, test data and handover steps with you. Keep passwords, API keys and private customer records out of the inquiry form.'],
    ['Can we change the team or arrange support after launch?',
      'Yes. We can review the next release together and discuss adding a specialist, reducing the workload or arranging maintenance. We confirm availability, timing, coverage and any change in cost before adjusting the agreement.'],
  ],
} as const;

export const hiringModels = [
  {title: 'Dedicated team', description: 'For a product with a regular release schedule. Keep the same people involved as you plan, build and review each release.'},
  {title: 'Fixed scope', description: 'For a defined outcome such as a new checkout. Agree on deliverables, acceptance criteria, milestones and cost up front.'},
  {title: 'Time and materials', description: 'For changing priorities or occasional improvements. Choose the next tasks, review the time spent and adjust the workload.'},
];
