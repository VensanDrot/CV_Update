export const links = {
  linkedin: 'https://www.linkedin.com/in/vensandrot/',
  github: 'https://github.com/VensanDrot',
  email: 'mailto:vensandrot@gmail.com',
  resume: '/VensanDrot.pdf',
};

export const currentRole = {
  organization: 'OTC Markets Group',
  start: '2026-10',
  end: null,
  role: 'SRE/Linux Engineer',
  dates: 'Oct 2026 – Present',
  place: 'New York, US',
  detail: 'Support Red Hat Enterprise Linux infrastructure, enterprise backup and recovery, load balancers, and physical servers. Contribute to an infrastructure automation framework with planned MCP integration for AI-assisted operations.',
};

export const experience = [
  currentRole,
  { organization: 'Xuron', start: '2025-04', end: '2026-10', role: 'Contract Software Engineer', dates: 'Apr 2025 – Oct 2026', place: 'Nashville, TN · Remote', detail: 'Built analytics pipelines, FastAPI and Node.js services, and role-specific reporting dashboards. Integrated AI APIs and MCP, and implemented role-based access and login verification.' },
  { organization: 'JUVA', start: '2025-08', end: '2025-12', role: 'Full Stack Software Engineer', dates: 'Aug 2025 – Dec 2025', place: 'Uzbekistan · Remote', detail: 'Built an e-commerce backend in Node.js, TypeScript, and PostgreSQL. Integrated OCTO Bank recurring payments, Yandex Delivery, and real-time order updates over WebSockets.' },
  { organization: 'JOWI Academy', start: '2024-12', end: '2025-03', role: 'Contract Frontend Software Engineer', dates: 'Dec 2024 – Mar 2025', place: 'Singapore · Remote', detail: 'Built an admin portal, a business website, and an employee platform for the academy. Integrated APIs for course management, tests, and exams.' },
  { organization: 'Ichanki', start: '2024-03', end: '2024-07', role: 'Contract Frontend Software Engineer', dates: 'Mar 2024 – Jul 2024', place: 'Uzbekistan · Remote', detail: 'Built the responsive storefront and CRM, integrated backend APIs, and improved the order-processing workflow.' },
  { organization: 'GMNY Construction', start: '2024-02', end: '2025-03', role: 'Full Stack Software Engineer', dates: 'Feb 2024 – Mar 2025', place: 'Brooklyn, NY', detail: 'Built an internal CRM with case management, Google Drive uploads, PDF exports, and scheduled database backups.' },
  { organization: 'Centrum Air', start: '2023-07', end: '2023-12', role: 'Contract Frontend Software Engineer', dates: 'Jul 2023 – Dec 2023', place: 'Uzbekistan · Remote', detail: 'Helped build the airline website, adding locale-aware routing and connecting the frontend to backend services.' },
  { organization: 'HydratioNation IV', start: '2023-06', end: '2023-08', role: 'Contract Full Stack Software Engineer', dates: 'Jun 2023 – Aug 2023', place: 'Baltimore, MD', detail: 'Built the customer-facing website and its admin tools, including a CRM and automated email.' },
  { organization: 'AlifTech UZB', start: '2021-06', end: '2023-04', role: 'Frontend Software Engineer', dates: 'Jun 2021 – Apr 2023', place: 'Tashkent, Uzbekistan', detail: 'Developed web interfaces across several projects and collaborated with backend engineers and project managers on delivery and performance.' },
];

export const education = [
  { organization: 'Brooklyn College', role: 'Master’s degree in Computer Science', dates: 'Jan 2026 – Jun 2027 (expected)', detail: 'GPA 4.0' },
  { organization: 'Brooklyn College', role: 'Bachelor’s degree in Computer Science', dates: 'Aug 2024 – Jun 2027 (expected)', detail: 'GPA 4.0' },
];

export const projects = [
  {
    id: 'xuron', title: 'Xuron', category: 'Healthcare AI', image: 'xuron.webp', color: 'lavender',
    preview: { title: 'Clinical conversation analytics', steps: ['Simulated session', 'Process sessions', 'Generate AI feedback', 'Report by role'] },
    summary: 'Reporting and AI feedback for simulated clinical conversations.',
    overview: 'Xuron uses virtual patients to help clinicians practice conversations in a simulated setting. My work focused on what happens after a session, from processing its data to presenting feedback and reports.',
    contributions: ['Automated the cleanup and processing of session data from multiple services.', 'Built role-specific dashboards and real-time services with TypeScript, Next.js, Python/FastAPI, Node.js, and Socket.IO.', 'Integrated AI APIs to analyze conversations and generate feedback.'],
    stack: ['TypeScript', 'Next.js', 'Python', 'FastAPI', 'Node.js', 'Socket.IO', 'AI APIs'],
  },
  {
    id: 'gmny-crm', title: 'GMNY CRM', category: 'Internal tools', image: 'gmny.webp', color: 'lime',
    preview: { title: 'Construction case management', steps: ['Track cases', 'Upload case files', 'Export PDF reports'] },
    summary: 'One workspace for construction cases, client records, and documents.',
    overview: 'The CRM brings case tracking and document management together for GMNY Construction. The case-management redesign improved processing speed by 30%, as reported in my résumé.',
    contributions: ['Built the CRM and case workflow with TypeScript and Next.js.', 'Connected file uploads to designated Google Drive folders and added PDF exports.', 'Scheduled automated database snapshots to support backup and recovery.'],
    stack: ['TypeScript', 'Next.js', 'Google Drive API'],
  },
  {
    id: 'ichanki', title: 'Ichanki', category: 'E-commerce', image: 'ichanki.webp', color: 'peach',
    preview: { title: 'Storefront and order operations', steps: ['Browse storefront', 'Connect catalog APIs', 'Process orders in CRM'] },
    summary: 'A responsive storefront and CRM for an online retailer.',
    overview: 'Ichanki needed a storefront for shoppers and a CRM for the team processing their orders. Frontend improvements increased order-processing efficiency by 35%, as reported in my résumé.',
    contributions: ['Implemented the storefront and CRM across mobile and desktop.', 'Worked with the backend team to integrate APIs and improve data exchange.'],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'TanStack'], url: 'https://ichanki.uz/',
  },
  {
    id: 'centrum-air', title: 'Centrum Air', category: 'Travel', image: 'centrum.webp', color: 'blue',
    screenshot: { file: 'centrum-preview.webp', domain: 'centrum-air.com', alt: 'Centrum Air public airline website' },
    preview: { title: 'Airline site navigation', steps: ['Choose a language', 'Browse airline pages', 'Load content from APIs'] },
    summary: 'A multilingual web experience for an international airline.',
    overview: 'I worked with a frontend team on the Centrum Air website. The updated site made it easier for travelers to navigate and choose their language, with page loads 15% faster according to my résumé.',
    contributions: ['Built responsive pages with Next.js and React.', 'Implemented localized routing and connected pages to backend APIs.'],
    stack: ['Next.js', 'React', 'i18next', 'Styled Components'], url: 'https://www.centrum-air.com/',
  },
  {
    id: 'hydrationation', title: 'HydratioNation IV', category: 'Client website', image: 'hydration.webp', color: 'blue',
    screenshot: { file: 'hydration-preview.webp', domain: 'hydrationationiv.com', alt: 'HydratioNation IV public services website' },
    preview: { title: 'Service website and admin tools', steps: ['Browse services', 'Manage customers in CRM', 'Send automated email'] },
    summary: 'A small-business launch site with a CRM and admin panel.',
    overview: 'HydratioNation IV needed a website to launch its hydration business, along with tools to manage customers and website content.',
    contributions: ['Built a responsive public website and custom CRM.', 'Added automated email with Nodemailer and an admin panel for website and product management.'],
    stack: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Nodemailer'], url: 'https://www.hydrationationiv.com/',
  },
];

export const workflow = [
  {
    id: 'code', name: 'Code', color: '#a3f0da',
    detail: 'Write application code, build interfaces and APIs, and put changes under version control.',
    tools: ['TypeScript', 'React', 'Next.js', 'Vue', 'React Native', 'Tailwind CSS', 'Node.js', 'Express', 'Python', 'FastAPI', 'Go', 'PostgreSQL', 'MongoDB', 'Git'],
  },
  {
    id: 'server', name: 'Build the server', color: '#a6cbff',
    detail: 'Provision compute, set up virtualization or containers, and configure how traffic reaches the service.',
    tools: ['VMware ESXi', 'HPE OneView', 'AWS', 'Docker', 'Load balancing'],
  },
  {
    id: 'os', name: 'Set up the OS', color: '#c6b9ff',
    detail: 'Set up Linux, configure system services, and automate repeatable operations.',
    tools: ['Linux', 'Red Hat Enterprise Linux', 'Infrastructure automation'],
  },
  {
    id: 'backup', name: 'Back up & recover', color: '#ffc197',
    detail: 'Back up servers with Veritas NetBackup, Veeam, and tape-based infrastructure, and verify recovery.',
    tools: ['Veeam', 'Veritas NetBackup', 'Tape backup'],
  },
];

export const sreToolNotes = {
  'VMware ESXi': 'Host and manage workloads on virtualized server infrastructure.',
  'HPE OneView': 'Manage physical HPE server infrastructure from a central console.',
  'Red Hat Enterprise Linux': 'Configure and support Linux hosts, system services, and infrastructure operations.',
  'Load balancing': 'Distribute traffic across services and troubleshoot connectivity.',
  'Infrastructure automation': 'Make repeatable infrastructure tasks easier to run consistently.',
  Veeam: 'Support enterprise backup and recovery workflows.',
  'Veritas NetBackup': 'Support enterprise backup jobs and restore operations.',
  'Tape backup': 'Use tape-based infrastructure for backup retention and recovery.',
};

export const publicRepositories = [
  {
    name: 'React_CV_WEB',
    title: 'My previous portfolio',
    description: 'The React and Next.js site I built to publish my early projects and professional work.',
    stack: ['React', 'Next.js'],
  },
  {
    name: 'Test_Mobile_App',
    title: 'Mobile app prototype',
    description: 'A React Native test project that connects a mobile interface to an API.',
    stack: ['React Native'],
  },
  {
    name: 'Weather-React-App',
    title: 'Weather app',
    description: 'A small React app that lays out a forecast in three-hour intervals.',
    stack: ['React'],
  },
];
