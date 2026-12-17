export const services = [
['software-development','Custom Software Development','Build software around the way your business works.','Business applications|SaaS platforms|Workflow systems','Map requirements and data flows|Build modular applications|Test critical business scenarios'],
['web-development','Website Development','Create fast, accessible websites and web applications that turn interest into action.','Corporate websites|Web portals|E-commerce','Plan content and navigation|Design responsive interfaces|Optimize performance and search visibility'],
['crm-development','CRM Development','Connect customer information, sales activities and follow-ups in one workspace.','Lead management|Sales pipelines|Customer dashboards','Map your sales stages|Integrate customer data|Configure roles and reporting'],
['ai-automation','AI Automation','Reduce repetitive work with intelligent workflows and carefully controlled AI tools.','AI assistants|Document processing|Workflow automation','Identify measurable use cases|Prototype with representative data|Add human review and monitoring'],
['mobile-app-development','Mobile App Development','Bring useful business experiences to customers and teams on mobile devices.','Cross-platform apps|Customer apps|Internal tools','Define device requirements|Prototype key journeys|Test on target devices'],
['ui-ux-design','UI/UX Design','Make complex products easier to understand and use.','Product design|Prototyping|Design systems','Research user needs|Validate interaction flows|Document reusable components'],
['api-integration','API Integration','Connect existing systems and reduce manual data transfers.','REST APIs|Webhooks|Data synchronization','Map system contracts|Handle errors and retries|Monitor integration health'],
['maintenance-support','Maintenance & Support','Keep applications useful as business requirements evolve.','Bug fixes|Performance tuning|Release support','Review existing architecture|Prioritize improvements|Plan safe releases']
].map(([slug,title,description,features,steps])=>({slug,title,description,features:features.split('|'),steps:steps.split('|')}));
export const industries = [
['healthcare','Healthcare','Manage appointments, patient access and lab reports in one place for clinics and diagnostic labs.','Appointment scheduling|Patient portals|Role-based access'],
['real-estate','Real Estate','Connect property listings to your CRM so agents can track enquiries, book viewings and follow up with buyers.','Property listings|Lead tracking|Document workflows'],
['education','Education','Let students apply online, access course materials and track their progress from a personal dashboard.','Learning portals|Admissions workflows|Student dashboards'],
['retail-ecommerce','Retail & E-commerce','Sync stock across stores and warehouses so shoppers see what’s available and staff can manage orders and returns.','Online storefronts|Inventory integrations|Order dashboards'],
['logistics','Logistics','Give dispatchers a live view of assigned loads and let customers track shipments from pickup to delivery.','Shipment tracking|Dispatch dashboards|Partner portals']
].map(([slug,title,description,features])=>({slug,title,description,features:features.split('|')}));
export const nav=[['Home','/'],['Services','/services/'],['Industries','/industries/'],['Portfolio','/portfolio/'],['About','/about/'],['Blog','/blog/']];
export {siteUrl} from './site-config';
