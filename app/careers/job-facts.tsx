import {BriefcaseBusiness, Clock3, MapPin, UsersRound} from 'lucide-react';
import type {Job} from '@/lib/careers';

export function JobFacts({job}: {job: Job}) {
  return <>
    <ul className="job-facts">
      <li><MapPin/>{job.location} · {job.workMode}</li>
      <li><Clock3/>{job.employment}</li>
      <li><BriefcaseBusiness/>{job.experience}</li>
      <li><UsersRound/>{job.openings} {job.openings === 1 ? 'opening' : 'openings'}</li>
    </ul>
    <ul className="job-skills" aria-label="Key skills">
      {job.skills.map(skill => <li key={skill}>{skill}</li>)}
    </ul>
  </>;
}
