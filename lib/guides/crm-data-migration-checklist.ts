import type {Article} from '../articles';

export const crmMigration: Article = {
  slug: 'crm-data-migration-checklist',
  category: 'CRM strategy',
  title: 'A CRM data migration checklist',
  seoTitle: 'CRM data migration checklist for sales teams',
  updated: '2026-12-17',
  summary: 'Move contacts and deals without losing ownership, follow-ups or customer history.',
  description: 'Plan a CRM migration with a field map, duplicate checks and a trial import. Verify record ownership, open deals and follow-up dates before switching systems.',
  photo: {
    name: 'crm-data', height: 1080,
    alt: 'Rows of spreadsheet data open on a laptop in a shared office',
    credit: 'Gorilla ROI Data Connector',
    url: 'https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w',
  },
  intro: 'A successful CRM migration lets a salesperson pick up an open conversation on the first morning. Test the links between contacts, companies, deals and tasks as carefully as the number of rows you import.',
  sections: [
    {
      id: 'inventory', title: 'Decide what the sales team needs on day one',
      paragraphs: [
        'Open a deal that is due to close this week. Follow the trail from the company record to the buyer, the latest quote and the next scheduled call. Ask the account owner which details they would need to take that call tomorrow.',
        'Repeat the exercise for a renewed contract and a lost deal. The answers help you separate active records from material that can stay in a searchable archive. Agree on the archive and retention plan with the people responsible for those records.',
      ],
    },
    {
      id: 'map', title: 'Map the fields and identifiers',
      paragraphs: [
        'Create a mapping sheet with one row per field. Record the old field name, destination, conversion rule and a sample value. For example, decide whether “Proposal shared” and “Quote emailed” should both become “Quote sent”. Check how that decision affects pipeline reports.',
        'Keep a cross-reference between the old and new IDs for each type of record. HubSpot, for example, supports unique identifiers for matching imported rows to existing records and associating different objects.',
      ],
      checklist: [
        'Preserve leading zeros in customer references such as 00127.',
        'Map former employees to an agreed owner or a review queue.',
        'Check date formats with a value such as 04/05/2026 that has two possible meanings.',
        'Carry over subscription preferences and exclusions before reconnecting any campaigns.',
      ],
      reference: {title: 'HubSpot guidance on import files and record identifiers', href: 'https://knowledge.hubspot.com/import-and-export/set-up-your-import-file'},
    },
    {
      id: 'duplicates', title: 'Review duplicates before the full import',
      paragraphs: [
        'Two contacts can share a purchasing inbox. One customer can also use different email addresses for separate branches. Put uncertain matches in a review list instead of merging everyone who shares an email address or company name.',
      ],
      example: {
        title: 'Reconcile the contact list',
        text: 'Start with the number of source rows. Subtract excluded rows, rejected records and the extra rows removed by approved merges. Compare that count with the contacts in an empty test workspace. Use the original record IDs to confirm that each open deal still belongs to the right buyer and branch.',
      },
    },
    {
      id: 'switch', title: 'Rehearse the switch and the recovery plan',
      paragraphs: [
        'Run the import in a test workspace with outbound messages disabled. Compare deal counts and values by owner, stage and currency. Ask a salesperson to find the last interaction and log the next task using a test record.',
        'Name the person who will approve the switch. Agree on a final export time and a way to capture edits made during the move. If a key check fails, know which system the team should use and how edits made during the trial will be reconciled.',
      ],
    },
  ],
  service: { name: 'CRM development', slug: 'crm-development' },
  related: ['custom-crm-or-off-the-shelf', 'prevent-duplicate-webhook-orders'],
};
