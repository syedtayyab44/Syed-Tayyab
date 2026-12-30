export const allowedProjectUrls = [
  'https://github.com/syedtayyab44/LOOP-AI',
  'https://bubble-pop-game-mu.vercel.app/',
  'https://github.com/syedtayyab44/Syed-Tayyab'
];
export const conceptProjects = ['Wallet Guard AI','TypeNova','RUSTTOK','NEXUS-AI','Chat','REVERSE-AI','FILLO','ZEX','Lovable-Unlimited','LeadForge AI','Bubble Pop Lab'];
export const profile = {
  name: 'Syed Tayyab',
  headline: 'Web Developer · AI Project Builder · E-Commerce Specialist',
  location: 'Lahore, Pakistan',
  summary: 'I build responsive web experiences, practical developer tools and e-commerce workflows. I enjoy taking an idea from a rough problem statement to a working interface, then refining the details that make it useful.',
  skills: {
    'Frontend': ['HTML5','CSS3','JavaScript','React (basic)','Responsive UI','Accessibility'],
    'Backend & data': ['Python (intermediate)','Node.js (foundational)','C#','ASP.NET','MVC','Razor','SQL Server'],
    'Tools & workflow': ['Git','GitHub','VS Code','Vercel','Chrome DevTools','API integration (basic)'],
    'AI, e-commerce & research': ['AI project building','n8n (basic)','Shopify operations','Product research','Product listings','Basic product SEO','B2B lead research']
  },
  services: [
    ['01','Web development','Responsive websites, clean interfaces and practical front-end experiences.'],
    ['02','AI & automation','Small AI-powered tools, workflow experiments and API-connected prototypes.'],
    ['03','E-commerce','Shopify store operations, product research, listings and basic product SEO.'],
    ['04','B2B research','Structured lead research for business outreach and prospecting workflows.']
  ],
  experience: [
    { role: 'Freelance Web Developer', company: 'Self-employed', period: 'May 2022 – Present', detail: 'Build responsive websites and practical web projects using front-end technologies, Git and deployment workflows.' },
    { role: 'Paid Intern', company: 'AdvanturaLabs', period: 'March 2026 · 2 months', detail: 'Completed a two-month paid internship, working through assigned technical and development tasks.' },
    { role: 'Unpaid Intern', company: 'Tech Souls', period: 'September 2026 · 1 month', detail: 'Completed a one-month unpaid internship, working through assigned technical tasks.' }
  ],
  projects: [
    { name:'LOOP-AI', type:'AI ENGINEERING TOOL', year:'2026', description:'A safety-first AI engineering workflow exploring proposed code diffs, static checks and Git worktree verification, with a Windows CLI and Android companion direction.', stack:['Python','AI tooling','Git workflows'], url:allowedProjectUrls[0], action:'VIEW SOURCE', visual:'loop' },
    { name:'Bubble Pop', type:'INTERACTIVE WEB GAME', year:'2026', description:'A browser-based game project, built as a playful interactive web experience and published as a live deployment.', stack:['JavaScript','Vite','Web'], url:allowedProjectUrls[1], action:'PLAY LIVE', visual:'bubble' },
    { name:'Portfolio / Source', type:'PERSONAL WEB PROJECT', year:'2026', description:'The codebase behind this portfolio: a responsive, accessible static site generated through a small build and QA pipeline.', stack:['HTML','CSS','JavaScript'], url:allowedProjectUrls[2], action:'VIEW REPOSITORY', visual:'site' }
  ],
  certifications: [
    ['Deloitte Australia Data Analytics Virtual Experience Program','Forage · December 2026'],
    ['Mastercard Cybersecurity Virtual Experience Program','Forage · December 2026'],
    ['Linklaters Hong Kong SAR Commercial Law Job Simulation','Forage · December 2026'],
    ['AWS Solutions Architecture Virtual Experience','Forage · November 2025'],
    ['IBM Python for Data Science (PY0101EN V3)','IBM Cognitive Class · December 2025'],
    ['Data Analysis with Python','freeCodeCamp · November 2025']
  ],
  education: 'Intermediate (FA) — INCOMPLETE. Punjab College, Lahore. Completed first year only.',
  github: 'https://github.com/syedtayyab44',
  email: 'contact.syedtayyab@gmail.com'
};
export function buildContent() { return { profile, allowedProjectUrls, conceptProjects }; }
