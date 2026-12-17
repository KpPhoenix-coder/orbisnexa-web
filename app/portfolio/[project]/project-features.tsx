import {
  type LucideIcon, Network, PanelTop, ListChecks, Gauge, TestTube, SlidersHorizontal,
  FileCheck, Receipt, Stethoscope, Building2, Microscope, ChartColumn, ShieldCheck,
  ScanLine, MonitorSmartphone, Globe, Search, GalleryHorizontal, Package, Boxes,
  BadgeCheck, Newspaper, MessageSquare, Layers, FilePenLine, Users, Calculator,
  Quote, CalendarDays, Mail, Phone, Briefcase, Workflow, Compass, ClipboardList,
  Wallet, PiggyBank, HandCoins, FileText, Download, Palette, Check,
} from 'lucide-react';
import type {Project} from '@/lib/portfolio-content';

// Icons follow the order of the features in each project brief.
const icons: Record<string, LucideIcon[]> = {
  laborbis: [Network, PanelTop, ListChecks, Gauge, TestTube, SlidersHorizontal, FileCheck,
    Receipt, Stethoscope, Building2, Microscope, ChartColumn, ShieldCheck, ScanLine, MonitorSmartphone],
  'aamstar-tradefame': [PanelTop, Globe, Search, MonitorSmartphone, GalleryHorizontal, Package,
    Boxes, BadgeCheck, Newspaper, MessageSquare, Layers],
  workpaper: [FilePenLine, MonitorSmartphone, Users, Calculator, BadgeCheck, Quote,
    CalendarDays, Newspaper, Mail, ChartColumn, Phone],
  'shri-misri-solutions': [MonitorSmartphone, Layers, Users, Workflow, Building2, Quote,
    ClipboardList, Briefcase, Newspaper, Phone, ChartColumn],
  sgnnl: [MonitorSmartphone, GalleryHorizontal, Wallet, PiggyBank, HandCoins, FileText,
    Download, Briefcase, Phone, Compass, Palette],
};

export function ProjectFeatures({project}: {project: Project}) {
  return <section className="case-features" aria-labelledby="features-heading">
    <h2 id="features-heading">Features<span>{project.features.length}</span></h2>
    <ul>
      {project.features.map((feature, index) => {
        const Icon = icons[project.slug]?.[index] ?? Check;
        return <li key={feature}>
          <span aria-hidden="true"><Icon strokeWidth={1.8}/></span>
          <div>{feature}</div>
        </li>;
      })}
    </ul>
  </section>;
}
