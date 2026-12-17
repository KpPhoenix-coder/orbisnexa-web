import type {Article} from '../articles';

export const softwareBrief: Article = {
  slug: 'custom-software-project-brief',
  category: 'Custom software',
  title: 'How to write a software project brief',
  seoTitle: 'How to write a custom software project brief',
  updated: '2026-12-17',
  summary: 'Turn a daily business problem into a clear scope, a first release and a test for success.',
  description: 'Write a custom software brief with a clear workflow, integration requirements and acceptance criteria. Use a purchase approval example to compare proposals.',
  photo: {
    name: 'software-discovery', height: 810,
    alt: 'A project team arranging coloured notes on a glass wall',
    credit: 'Vitaly Gariev',
    url: 'https://unsplash.com/photos/team-collaborating-with-sticky-notes-on-glass-wall-TSyD0nGc0Bs',
  },
  intro: 'A useful software brief describes one job from start to finish, who does it and how you’ll know the new system works. A real example gives developers enough detail to ask better questions and estimate the first release.',
  sections: [
    {
      id: 'current-process', title: 'Start with the last time the process broke',
      paragraphs: [
        'Take a purchase request that got stuck last week. A site supervisor needed spare parts, a manager approved the price by email and the buyer placed the order. Then the supplier changed the price. The buyer couldn’t tell whether the original approval still applied.',
        'That last sentence belongs at the top of the project brief. It explains why a team with email and a spreadsheet might need custom software. Attach a redacted request and the approval trail so a developer can follow the decisions.',
      ],
    },
    {
      id: 'scope', title: 'Define the first release',
      paragraphs: [
        'List the people who make or depend on each decision. For each person, give one action they need to take and one piece of information they need to see. Set a boundary around the first working version.',
      ],
      example: {
        title: 'Example scope for a purchase approval tool',
        text: 'A supervisor submits a request with a supplier quote. A manager approves a specific revision. The buyer can see the approved amount and export a purchase order. The existing accounting system still handles invoices and payments. Supplier onboarding can wait for a later release.',
      },
    },
    {
      id: 'acceptance', title: 'Write acceptance criteria a buyer can test',
      paragraphs: [
        'An acceptance criterion describes an outcome that someone can check. Agree on the rule with the people who own the process, then try it with actual values. Suppose your team decides that every price change requires a new approval.',
      ],
      checklist: [
        'Approve a supplier quote. Check that the exported purchase order matches the approved amount.',
        'Change the price. The export becomes unavailable and the manager sees the revised amount.',
        'Approve the revision. Both decisions remain in the history, and the export uses the new amount.',
        'Have two buyers open the same request. After the first buyer places the order, the second can see that it has already been placed.',
      ],
      reference: {title: 'GOV.UK guidance on user stories and acceptance criteria', href: 'https://www.gov.uk/service-manual/agile-delivery/writing-user-stories'},
    },
    {
      id: 'estimates', title: 'Compare estimates against the same brief',
      paragraphs: [
        'Name each system the application must exchange data with. A CSV export that a buyer uploads once a day takes different work from a live accounting integration that must report rejected orders. Specify which version you need and who can provide a sample file or test account.',
        'Ask each development team to separate the first release, optional work and ongoing support in its estimate. Ask which assumptions could change the price. If one proposal includes migration of five years of orders and another starts with open requests only, settle that question before comparing totals.',
      ],
    },
  ],
  service: { name: 'Custom software development', slug: 'software-development' },
  related: ['custom-crm-or-off-the-shelf', 'usability-testing-prototype'],
};
