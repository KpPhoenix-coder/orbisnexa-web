import {posts, type Article} from './articles';
import {projects, type Project} from './portfolio-content';

type Reading = {project: string; guide: string; industry?: Article['industry']};

// Pair a guide and a real example without attributing additional features to the client.
const reading: Reading[] = [
  {project: 'laborbis', guide: 'clinic-appointment-scheduling', industry: 'healthcare'},
  {project: 'aamstar-tradefame', guide: 'planning-a-business-website'},
  {project: 'workpaper', guide: 'website-maintenance-checklist'},
  {project: 'shri-misri-solutions', guide: 'usability-testing-prototype'},
  {project: 'sgnnl', guide: 'improve-core-web-vitals'},
];

export function projectReading(project: Project) {
  const entry = reading.find(item => item.project === project.slug);
  return {
    guide: posts.find(post => post.slug === entry?.guide),
    industry: entry?.industry,
  };
}

export function guideProject(post: Article) {
  const entry = reading.find(item => item.guide === post.slug);
  return projects.find(project => project.slug === entry?.project);
}
