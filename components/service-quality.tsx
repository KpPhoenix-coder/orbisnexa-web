import {CheckCircle2} from 'lucide-react';

const qualityCopy: Record<string, [string, string, string]> = {
  'web-development': ['Built for visitors.', 'Easy to manage.', 'A good website works for the people browsing it and the team keeping it up to date.'],
  'software': ['Built for today.', 'Ready for change.', 'We plan how your team will operate, maintain and extend the application after launch.'],
  'crm-development': ['Clear records.', 'Connected teams.', 'Your CRM should make it easy to find the right customer information and know who can change it.'],
  'ai-automation': ['Clear boundaries.', 'Human oversight.', 'We define what the automation can do, what data it can use and when a person needs to review the result.'],
  'mobile-app-development': ['Different devices.', 'One experience.', 'We check how the app behaves across platforms, from the first interaction to the next update.'],
  'ui-ux-design': ['Easy to use.', 'Ready to build.', 'A design needs to make sense to the people using it and to the developers turning it into a product.'],
  'api-integration': ['Reliable connections.', 'Visible failures.', 'We define how systems exchange data and how your team can spot and resolve failed transfers.'],
  'maintenance-support': ['Careful changes.', 'Clear ownership.', 'Every update starts with understanding the existing system and ends with a record of what changed.'],
};

type Props = {
  prefix: string;
  items: readonly {title: string; description: string}[];
};

export function ServiceQuality({prefix, items}: Props) {
  const [heading, accent, intro] = qualityCopy[prefix];
  const titleId = prefix === 'software' ? 'quality-title' : prefix + '-quality-title';
  return <section className="sw-section sw-quality" id={prefix + '-quality'} aria-labelledby={titleId}>
    <div className="sw-container sw-quality-layout">
      <div>
        <p className="sw-eyebrow">Quality standards</p>
        <h2 id={titleId}>{heading}{' '}<br/><span>{accent}</span></h2>
        <p className="sw-description">{intro}</p>
      </div>
      <ul className="sw-standards">
        {items.map(({title, description}) =>
          <li key={title}>
            <h3><CheckCircle2 size={20} aria-hidden="true"/>{title}</h3>
            <p>{description}</p>
          </li>
        )}
      </ul>
    </div>
  </section>;
}
