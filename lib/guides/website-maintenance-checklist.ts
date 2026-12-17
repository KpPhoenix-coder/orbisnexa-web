import type {Article} from '../articles';

export const websiteMaintenance: Article = {
  slug: 'website-maintenance-checklist',
  category: 'Maintenance & support',
  title: 'A website maintenance checklist',
  seoTitle: 'Website maintenance checklist for businesses',
  updated: '2026-12-17',
  summary: 'Check enquiries, releases and backups with a schedule your team can repeat.',
  description: 'Use a website maintenance checklist for weekly enquiry tests, software updates and backup recovery. Assign owners and verify what happens after each release.',
  photo: {
    name: 'backup-restore', height: 960,
    alt: 'An external drive and card reader connected to a laptop on a wooden desk',
    credit: 'Samsung Memory US',
    url: 'https://unsplash.com/photos/hands-typing-on-laptop-connected-to-external-hard-drive-LdPJ8Ec0fgU',
  },
  intro: 'A homepage can load normally while every new enquiry goes to an unattended inbox. Build your maintenance schedule around the tasks customers rely on, and make one person responsible for checking each result.',
  sections: [
    {
      id: 'weekly', title: 'Follow a weekly test enquiry to its destination',
      paragraphs: [
        'Pick one important route through the site. For a training provider, that might mean opening a course page on a phone, choosing a date and requesting a callback. Use a clearly marked test enquiry and a contact address your team controls.',
        'Start with a weekly check and adjust the frequency to the impact of a missed request. A business that relies on online bookings throughout the day may need automated checks between manual tests.',
      ],
      checklist: [
        'Open a page that receives traffic from search or advertising. Verify the main button and phone link.',
        'Enter an invalid value, correct it and check that the rest of the form stays filled in.',
        'Submit a test enquiry. Confirm that the correct team receives exactly one copy with the selected service.',
        'Check that the CRM creates a task for the right owner. Close the test record and exclude it from sales reports.',
      ],
    },
    {
      id: 'updates', title: 'Check changes before and after each release',
      paragraphs: [
        'Keep a short list of the website components that affect bookings, payments or enquiries. Before an update, note the current versions, what will change and how to return to the previous working release.',
        'Try the update on a separate copy of the website. Test the customer journey with outbound integrations in test mode. After release, repeat the checks on the live site using an agreed test route. Record the result and the person who checked it.',
      ],
    },
    {
      id: 'backups', title: 'Find out what a backup can actually restore',
      paragraphs: [
        'Ask the hosting provider what each backup contains. For WordPress, the database contains posts and settings, while files include themes, plugins and uploads. A recovery plan needs to account for both. A separate booking platform or CRM may have its own export process.',
        'Restore a backup in an isolated environment with external notifications disabled. Open a recent article, check its images and compare the latest recovered enquiry with the original record. Note how long it took and what was missing.',
      ],
      example: {
        title: 'A recovery question for a booking site',
        text: 'Suppose the most recent usable backup is from midnight and the site goes down at 4 pm. Where will staff find the bookings made in between? If a separate booking system holds them, document how to reconcile those reservations before reopening the website.',
      },
      reference: {title: 'WordPress documentation on backing up files and databases', href: 'https://developer.wordpress.org/advanced-administration/security/backup/'},
    },
    {
      id: 'review', title: 'Review the maintenance log each month',
      paragraphs: [
        'Keep the log short enough to read in one meeting. Include the date, affected page, symptom, owner, action and evidence that the fix worked. Mark repeat failures so they’re easy to spot.',
        'If three separate form changes have broken the same CRM connection, add a repeatable test for that connection before the next release. That turns the maintenance history into a practical improvement for the website.',
      ],
    },
  ],
  service: { name: 'Maintenance & support', slug: 'maintenance-support' },
  related: ['improve-core-web-vitals', 'planning-a-business-website'],
};
