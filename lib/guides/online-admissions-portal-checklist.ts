import type {Article} from '../articles';

export const admissionsPortal: Article = {
  slug: 'online-admissions-portal-checklist',
  industry: 'education',
  category: 'Education',
  title: 'An online admissions portal checklist',
  seoTitle: 'Online admissions portal checklist for colleges',
  updated: '2026-12-17',
  summary: 'Help applicants save progress, fix a document and know when their application is complete.',
  description: 'Test a college admissions portal from draft to submission. Check mobile uploads, document corrections, reviewer queues and application receipts.',
  photo: {
    name: 'student-admissions', height: 960,
    alt: 'A student working beside a laptop under a reading lamp in a library',
    credit: 'Ashutosh Gupta',
    url: 'https://unsplash.com/photos/focused-student-studying-at-a-library-table-with-a-laptop-NASjMHJ9OhI',
  },
  intro: 'Ask an applicant to start a form on a phone, finish it on a laptop and replace one unreadable document. That single exercise tests the handover between a college admissions portal and the team reviewing applications.',
  sections: [
    {
      id: 'draft', title: 'Show what the application requires',
      paragraphs: [
        'Choose one course and intake for the test. Ask the admissions team which documents every applicant needs, which depend on earlier answers and which can follow later. Turn those rules into a checklist the applicant can see before starting.',
        'For example, a transfer applicant might need a transcript from a previous college. Select the transfer option and check that the extra requirement appears. Change the answer back and make sure the portal stops asking for that document.',
        'Save the first section, sign out and reopen the draft on another device. Check that the course, intake and completed answers are still there and that the applicant can tell where to resume.',
      ],
    },
    {
      id: 'upload', title: 'Make upload errors easy to fix',
      paragraphs: [
        'Show the accepted file formats and size limit beside the upload control. Try a photo taken on a phone. If the file is too large, identify the document and give the limit in the error message. Keep the rest of the application intact.',
      ],
      example: {
        title: 'Example message for a rejected file',
        text: 'Your transcript is 8 MB. Choose a PDF smaller than 5 MB and upload it again. Your other documents are saved.',
      },
      reference: {title: 'GOV.UK Design System guidance on file uploads', href: 'https://design-system.service.gov.uk/components/file-upload/'},
    },
    {
      id: 'review', title: 'Return one document for correction',
      paragraphs: [
        'A file can pass the upload checks and still be unreadable. Give the reviewer a way to request a replacement for that one item. The applicant should see which page needs attention, who to contact and when to send the correction.',
        'Try a transcript with the last page missing. Ask the reviewer to request a complete copy. Replace it from the applicant account and check that the new version returns to the review queue under the original application number. Previously accepted documents should keep their status.',
      ],
    },
    {
      id: 'receipt', title: 'Check the submission receipt',
      paragraphs: [
        'Define what “submitted” means for your college. If staff still need to verify the documents, explain that step on the receipt so applicants know when to check back.',
      ],
      checklist: [
        'Match the reference number on the receipt to the record in the reviewer’s queue.',
        'Show the submission time, course, intake and any outstanding tasks.',
        'Refresh the confirmation page and check that no duplicate application appears.',
        'Open a corrected application and verify that the original submission time and the later upload time are both available to staff.',
      ],
    },
  ],
  service: {name: 'Custom software development', slug: 'software-development'},
  related: ['usability-testing-prototype', 'custom-software-project-brief'],
};
