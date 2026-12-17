import {
  Activity, Cable, Check, ClipboardCheck, Code2, FileJson, Fingerprint, FlaskConical,
  GitPullRequest, Layers3, LayoutDashboard, LayoutTemplate, Lightbulb, ListChecks,
  MousePointer2, Network, Palette, PenTool, Rocket, Search, Smartphone, Target, Wrench,
  type LucideIcon,
} from 'lucide-react';
import './delivery-process.css';

const processIcons: Record<string, LucideIcon[]> = {
  about: [Lightbulb, Fingerprint, Code2, Rocket],
  home: [Search, PenTool, Code2, Rocket],
  'software-development': [Lightbulb, Fingerprint, Code2, Rocket],
  'web-development': [Search, Palette, Code2, Rocket],
  'crm-development': [Search, LayoutDashboard, Code2, Rocket],
  'ai-automation': [Target, FlaskConical, Cable, Activity],
  'mobile-app-development': [Search, Smartphone, Code2, Rocket],
  'ui-ux-design': [Search, LayoutTemplate, MousePointer2, Layers3],
  'api-integration': [Network, FileJson, Cable, Activity],
  'maintenance-support': [Search, ListChecks, Wrench, GitPullRequest],
};

type Props = {
  id: string;
  slug?: string;
  name?: string;
  steps: readonly {title: string; description: string; output?: string}[];
};

export function DeliveryProcess({id, slug = 'home', name, steps}: Props) {
  const home = slug === 'home';
  const prefix = home ? 'nx' : slug === 'about' ? 'about' : 'sw';
  const heading = id + '-heading';
  const [first, second, third, last] = processIcons[slug];
  const icons = [first, second, third, ClipboardCheck, last];
  return <section className={prefix + '-section ' + (home ? 'nx-process-section' : 'service-delivery')} id={id} aria-labelledby={heading}>
    <div className={prefix + '-container'}>
      <div className="delivery-intro">
        <div>
          <p className={prefix + '-eyebrow'}>How we work</p>
          <h2 id={heading}>{home ? <>Our five-step project <span>delivery process.</span></> : <>{name} <span>Process.</span></>}</h2>
        </div>
        <p>{home ? 'We follow the same five steps for websites, mobile apps, custom software and AI automation, from discovery to ongoing support.' :
          'See what happens at each step, what you receive and how we check the work before delivery.'}</p>
      </div>
      <ol className="delivery-steps" role="list">
        {steps.map(({title,description,output},index) => {
          const Icon = icons[index];
          return <li key={title}>
            <span className="delivery-icon" aria-hidden="true"><Icon size={24} strokeWidth={1.8}/></span>
            <div>
              <span className="delivery-index">Step 0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              {output && <span className="delivery-result"><Check size={15} aria-hidden="true"/>{output}</span>}
            </div>
          </li>;
        })}
      </ol>
    </div>
  </section>;
}
