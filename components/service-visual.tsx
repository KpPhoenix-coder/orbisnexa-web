import {projectImage} from '@/lib/image-sources';
import {Check, ClipboardCheck, FileText, FlaskConical, MousePointer2, TestTube, UserRound} from 'lucide-react';
import {DeviceFrame} from './device-frame';
import './service-visual.css';

const navy = '#0a2046';

const labWorkflow = [
  [UserRound, 'Register the patient', 'Create a patient record and order tests.'],
  [TestTube, 'Track the sample', 'Record collection and follow its progress.'],
  [ClipboardCheck, 'Verify results', 'Review test values and approve the report.'],
  [FileText, 'Issue the report', 'Generate a branded PDF for the patient.'],
] as const;

function SoftwareScene() {
  return <DeviceFrame>
    <svg className="device-screen" viewBox="0 0 800 500" preserveAspectRatio="none" fill={navy} aria-hidden="true">
      <rect width="800" height="500" fill="#f1f5fb"/>
      <rect width="800" height="82" fill={navy}/>
      <FlaskConical x="35" y="21" size={40} color="#ff985f"/>
      <text x="91" y="52" fontSize="34" fontWeight="700" fill="white">LabOrbis</text>
      <text x="764" y="50" textAnchor="end" fontSize="25" fill="#cfe3fc">Laboratory workflow</text>
      {labWorkflow.map(([Icon, title, detail], i) =>
        <g key={title} transform={'translate(30 ' + (100 + i * 97) + ')'}>
          <rect width="740" height="86" rx="15" fill="white"/>
          <circle cx="48" cy="43" r="30" fill="#fff1e7"/>
          <Icon x="31" y="26" size={34} color="#c8480f"/>
          <text x="98" y="36" fontWeight="700" fontSize="27">{title}</text>
          <text x="98" y="65" fill="#4b607c" fontSize="22">{detail}</text>
          <g transform="translate(688 43)">
            <g className="device-check" style={{animationDelay:i*.45+'s'}}>
              <circle r="20" fill="#14755e"/>
              <Check x="-13" y="-13" size={26} color="white"/>
            </g>
          </g>
        </g>
      )}
    </svg>
  </DeviceFrame>;
}

function WebsiteScene() {
  return <figure className="service-scene portfolio-scene" aria-label="Responsive website designs by OrbisNest">
    {['aamstar','workpaper','shri'].map((name,i) =>
      <img key={name} {...projectImage(name)} fetchPriority={i === 0 ? 'high' : 'low'} decoding="async"
        alt={['Aamstar TradeFame','Workpaper','Shri Misri Solutions'][i] + ' responsive website'}/>
    )}
  </figure>;
}

function CustomerScene() {
  return <div className="scene-pipeline">
    <strong>Sales pipeline</strong>
    {['Enquiry', 'Meeting', 'Proposal'].map((name,i) =>
      <span key={name}><Check size={15} style={{animationDelay: (i * .9 + .6) + 's'}}/>{name}</span>)}
  </div>;
}

function SupportScene() {
  return <svg className="scene-monitor" viewBox="0 0 600 130" fill="none">
    <text x="28" y="42" fontSize="20" fontWeight="600" fill="white">System health</text>
    <circle cx="553" cy="35" r="8" fill="#65efba"/>
    <path d="M28 87H572" stroke="#ffffff35"/>
    <path className="scene-trace" pathLength="1" d="M28 87h45l15-12 18 32 17-49 19 29h65l28-20 30 36 18-16h48l15-19 20 34 20-49 23 34h65l21-17 24 31 20-14h32" stroke="#65efba" strokeWidth="4" strokeLinejoin="round"/>
  </svg>;
}

function DesignScene() {
  return <div className="scene-palette">
    {['#081e43','#4172e2','#f79058','#ff560c'].map((color,i)=>
      <i key={color} style={{background:color,animationDelay: i*.2 + 's'}}/>)}
    <MousePointer2 className="scene-pointer" fill={navy} color="white" size={32}/>
  </div>;
}

function MobileScene() {
  return <div className="scene-alert"><Check size={20}/>Trip saved</div>;
}

function AiScene() {
  return <svg className="scene-overlay" viewBox="0 0 591 443" fill="none">
    {['M6 227H70L109 206L146 206','M589 210H514L470 184','M73 0L118 52L118 99L155 120','M223 442L223 373L275 331L275 284','M588 372L537 343L472 306L423 246'].map((d,i)=>
      <path key={i} className="scene-packet" d={d} pathLength="1" style={{animationDelay:i*.24+'s'}}/>)}
    <ellipse cx="300" cy="156" rx="92" ry="60" className="scene-glow"/>
  </svg>;
}

function ApiScene() {
  return <svg className="scene-overlay" viewBox="0 0 591 443" fill="none">
    {[0,16,32,48].map((y,i)=>
      <path key={y} className="scene-packet" pathLength="1" style={{animationDelay:i*.32+'s'}}
        d={'M162 '+(298+y)+' C354 '+(254+y)+' 190 '+(138+y*.72)+' 454 '+(96+y*.72)}/>)}
  </svg>;
}

const scenes: Record<string,[string,string,React.ComponentType]> = {
  'ai-automation': ['ai','Illuminated neural processor with signals arriving from the circuit board',AiScene],
  'crm-development': ['crm','Two colleagues reviewing a sales pipeline',CustomerScene],
  'mobile-app-development': ['mobile','Travel planner app with a saved trip notification',MobileScene],
  'ui-ux-design': ['design','Mobile interface sketches and a digital colour palette',DesignScene],
  'api-integration': ['api','Two connected systems exchanging data over illuminated paths',ApiScene],
  'maintenance-support': ['support','Server equipment with an illustrated system health graph',SupportScene],
};

export function ServiceVisual({slug}:{slug:string}) {
  if (slug === 'software-development') return <SoftwareScene/>;
  if (slug === 'web-development') return <WebsiteScene/>;
  const [image,alt,Motion] = scenes[slug];
  return <figure className="service-scene">
    <img src={'/scene-'+image+'.webp'} alt={alt} width={587} height={439} fetchPriority="high"/>
    <div aria-hidden="true"><Motion/></div>
  </figure>;
}
