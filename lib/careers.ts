export type Job = {
  slug: string; title: string; department: string; active: boolean; openings: number;
  location: string; workMode: string; employment: string; experience: string;
  logo: string; skills: string[]; description: string;
  responsibilities: string[]; requirements: string[];
};

export const careersPath = '/careers/';
export const applicationPath = (job: Job) => careersPath + 'apply/' + job.slug + '/';

const jobs: Job[] = [
  {
    slug: 'laravel-developer', title: 'Laravel Developer', department: 'Backend engineering',
    active: true, openings: 1, location: 'Ahmedabad', workMode: 'On-site', employment: 'Full-time',
    experience: '2–3 years', logo: '/technology-logos/laravel.svg',
    skills: ['Laravel', 'PHP', 'MySQL', 'REST APIs'],
    description: 'Build the APIs and business logic behind customer portals, CRM systems and SaaS products. Work with our frontend and QA teams from the first database migration to release.',
    responsibilities: [
      'Turn workflows such as order approvals and invoicing into Laravel services and REST endpoints.',
      'Design MySQL tables, write migrations and profile slow Eloquent queries.',
      'Connect external APIs and handle retries safely with queues and scheduled jobs.',
      'Write feature tests, review pull requests and investigate issues with QA before and after release.',
    ],
    requirements: [
      '2–3 years of hands-on experience building PHP applications with Laravel.',
      'Comfort with Eloquent relationships, validation, middleware and role-based access.',
      'Experience with Git, SQL indexes, database transactions and automated tests in PHPUnit or Pest.',
      'Ability to explain API contracts and troubleshoot requests with frontend developers.',
    ],
  },
  {
    slug: 'flutter-developer', title: 'Flutter Developer', department: 'Mobile engineering',
    active: true, openings: 1, location: 'Ahmedabad', workMode: 'On-site', employment: 'Full-time',
    experience: '2–3 years', logo: '/technology-logos/flutter.svg',
    skills: ['Flutter', 'Dart', 'Android', 'iOS'],
    description: 'Build Android and iOS apps from a shared Flutter codebase. Work with designers and API developers to make everyday tasks reliable across devices and network conditions.',
    responsibilities: [
      'Turn Figma designs into accessible, reusable Flutter widgets that adapt to different screen sizes.',
      'Integrate REST APIs, authentication, local storage and push notifications.',
      'Handle slow networks and offline changes, and profile rendering and startup performance.',
      'Write widget tests, reproduce bugs on real devices and prepare builds for store releases.',
    ],
    requirements: [
      '2–3 years of experience building mobile apps with Flutter and Dart.',
      'Practical experience with asynchronous code, navigation and state management using Riverpod, BLoC or Provider.',
      'Familiarity with JSON APIs, secure token storage and debugging in Flutter DevTools.',
      'Experience using Git and preparing or supporting Android and iOS releases.',
    ],
  },
];

export const vacancies = jobs.filter(job => job.active && job.openings > 0);
export const findJob = (slug: string) => vacancies.find(job => job.slug === slug);
export const careersTitle = 'Software Developer Jobs in Ahmedabad';
export const careersDescription = 'Explore software development careers at OrbisNest in Ahmedabad. Check open roles, experience and skills, then apply online with your PDF resume.';

export function resumeLimitMB() {
  const limit = Number(process.env.CAREERS_MAX_RESUME_MB);
  return Number.isInteger(limit) && limit >= 1 && limit <= 3 ? limit : 3;
}
