export const industriesOverviewSeo = {
  title: 'Custom Software Solutions by Industry',
  description: 'Explore custom software for healthcare, real estate, education, retail, e-commerce and logistics. See what OrbisNest builds for teams in each industry.',
};

export const industryContent = {
  healthcare: {
    title:'Healthcare Software Development',
    description:'OrbisNest builds healthcare software for clinics and diagnostic labs, including patient portals, appointment scheduling and role-based access.',
    summary:'We build healthcare software for clinics and diagnostic labs. Connect appointment scheduling, sample tracking and patient reports so reception and lab staff can see the status of each visit.',
    example:'From booking to report delivery',
    steps:['Reception confirms a time slot','Lab staff review the report','The patient receives a portal notification'],
    solutions:[
      ['Appointment scheduling','Show available slots by location and practitioner. Let reception reschedule visits and send reminders without maintaining a separate calendar.','web-development'],
      ['Patient portals','Give patients a sign-in to check upcoming visits and download released reports. Keep draft results in the staff workspace.','software-development'],
      ['Role-based access','Define what receptionists, lab staff and reviewers can see or change. Record who approved a report and when it was released.','ui-ux-design']
    ],
    faqs:[
      ['Can a portal work with our existing lab software?','We review the interfaces your lab system provides and how it identifies patients and orders. A first integration could show appointment status or make approved reports available in the portal.'],
      ['Can multiple clinics share one system?','Yes. Branch-specific schedules and permissions can keep day-to-day work separate while authorised managers see activity across locations.'],
      ['How do you plan access to patient information?','We map the information each role needs, agree on retention and access rules with your team, and test permissions using sample records before launch.']
    ]
  },
  'real-estate': {
    title:'Real Estate Software Development',
    description:'Explore real estate software development for agencies and property teams, from searchable listings to CRM lead tracking, site visits and document workflows.',
    summary:'We build property websites and real estate CRM systems for agencies. Agents can see which listings a buyer shortlisted, schedule a viewing and pick up the conversation after a site visit.',
    example:'From property search to viewing',
    steps:['A buyer requests a viewing','The CRM assigns a local agent','The agent confirms the visit and follow-up'],
    solutions:[
      ['Property listings','Let visitors filter by location, price and availability. Give staff one place to update photos, floor plans and listing status.','web-development'],
      ['Real estate CRM','Capture the property behind each enquiry, flag repeat contacts and assign the next call to an agent with a due date.','crm-development'],
      ['Document workflows','Collect documents against the right property, track missing files and route completed sets to the person responsible for review.','software-development']
    ],
    faqs:[
      ['Can our website send leads to our current CRM?','If your CRM supports an API or webhooks, we can pass the property ID, enquiry source and contact details into the correct pipeline.'],
      ['How can we avoid showing unavailable properties?','Choose one inventory source for availability. The site can check for updates on a schedule or when a listing changes, and flag failed updates for staff.'],
      ['Can agents manage viewings on a phone?','A mobile-friendly agent view can show daily appointments, property notes and follow-up tasks. A dedicated app is an option if agents need offline access.']
    ]
  },
  education: {
    title:'Education Software Development',
    description:'Custom education software for schools and training providers. Explore online admissions, learning portals and student dashboards from OrbisNest.',
    summary:'We build admissions portals and learning platforms for schools, colleges and training providers. Applicants can track missing documents while staff review submissions in one queue.',
    example:'From application to first lesson',
    steps:['An applicant submits the required files','Admissions staff confirm enrolment','The student opens their course workspace'],
    solutions:[
      ['Learning portals','Organise materials by course and class. Let teachers publish lessons, collect assignments and return feedback in one workspace.','web-development'],
      ['Online admissions','Save partially completed forms, show applicants which documents are missing and route submissions to the right reviewer.','software-development'],
      ['Student dashboards','Bring attendance, deadlines and course progress into a personal view. Connect existing student records to avoid entering grades twice.','api-integration']
    ],
    faqs:[
      ['Can we keep our current learning management system?','Yes. We can start with a separate admissions portal or dashboard and review the enrolment and course data your existing system can share.'],
      ['Can teachers and students have different dashboards?','Teachers can see class submissions and outstanding reviews, while students see their own assignments, marks and feedback.'],
      ['What should we build before the next intake?','Start with the application form, document checklist and reviewer queue. Test these with a small group before adding enrolment and course access.']
    ]
  },
  'retail-ecommerce': {
    title:'Retail & E-commerce Software Development',
    description:'Build a custom e-commerce storefront, connect retail inventory and track orders across locations with OrbisNest software development services.',
    summary:'We connect e-commerce websites to retail inventory, payments and shipping. Staff can reserve stock for an online order before the last item sells at the counter.',
    example:'From checkout to dispatch',
    steps:['A shopper selects a product variant','The store reserves stock for the order','The warehouse shares a tracking link'],
    solutions:[
      ['Online storefronts','Make product variants easy to compare, show delivery options before checkout and give returning customers access to previous orders.','web-development'],
      ['Inventory integrations','Match product codes across your point-of-sale system, warehouse and online store. Flag stock differences for review.','api-integration'],
      ['Order dashboards','Group orders by fulfilment stage so staff can find delayed shipments, handle returns and check refund status.','software-development']
    ],
    faqs:[
      ['Can you connect our online store to a physical shop?','We check how your point-of-sale platform shares stock and sales data, then map products and locations so both channels can use the same inventory records.'],
      ['Can we improve checkout without rebuilding the store?','Often, yes. We can review the current checkout, identify where shoppers leave and check which changes your commerce platform allows.'],
      ['How can staff handle partial returns?','A returns screen can record individual items, quantities and reasons, then send the approved adjustment to inventory and payment systems that support it.']
    ]
  },
  logistics: {
    title:'Logistics Software Development',
    description:'OrbisNest builds logistics software for dispatch teams, carriers and customers, including shipment tracking, route dashboards and partner portals.',
    summary:'We build logistics software for dispatch teams, drivers and carriers. A shared shipment history helps dispatchers spot delays and lets customers check delivery progress without calling.',
    example:'From pickup to proof of delivery',
    steps:['Dispatch assigns a pickup','The driver records each milestone','The customer receives delivery confirmation'],
    solutions:[
      ['Shipment tracking','Combine carrier updates into a shipment timeline. Show the latest known location, expected arrival and time of the last update.','api-integration'],
      ['Dispatch dashboards','Group jobs by route, driver and pickup window. Highlight unassigned loads and delays so dispatchers can prioritise exceptions.','software-development'],
      ['Partner portals','Let carriers accept jobs and upload proof of delivery from a phone. Give customers access to documents for their own shipments.','web-development']
    ],
    faqs:[
      ['Can one dashboard track shipments from several carriers?','Yes. We map each supported carrier’s events to shared stages such as collected, in transit and delivered, while keeping the original event for investigation.'],
      ['What happens when a driver loses connectivity?','A driver app can queue scans and delivery notes on the device, then upload them when the connection returns. Dispatchers can see when the last update arrived.'],
      ['Can customers track deliveries without calling dispatch?','A customer portal can show the latest carrier update, expected arrival and delivery receipt. The update frequency depends on the data the carrier provides.']
    ]
  }
} as const;
