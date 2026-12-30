export const allowedProjectUrls = [
  'https://github.com/syedtayyab44/LOOP-AI',
  'https://bubble-pop-game-mu.vercel.app/',
  'https://github.com/syedtayyab44/Syed-Tayyab'
];
export const conceptProjects = ['Wallet Guard AI','TypeNova','RUSTTOK','NEXUS-AI','Chat','REVERSE-AI','FILLO','ZEX','Lovable-Unlimited'];
export const profile = {
  name: 'Syed Tayyab',
  headline: 'Web Developer · E-Commerce Specialist · AI Project Builder',
  location: 'Lahore, Pakistan',
  summary: 'I build responsive web experiences, work with Shopify e-commerce operations, research B2B leads, and prototype AI-powered tools. My approach is practical: understand the problem, build a useful solution, and verify the result.',
  skills: {
    'Web development': ['HTML5','CSS3','JavaScript','React (basic)','Node.js (foundational)','C#','ASP.NET','MVC','Razor','SQL Server'],
    'Tools & workflow': ['Git','GitHub','VS Code','Vercel','Chrome DevTools'],
    'E-commerce & research': ['Shopify store operations','Product research','Product listings','Basic product SEO','B2B lead generation'],
    'AI & automation': ['Python (intermediate)','API integration (basic)','n8n (basic)','AI project building','Technical research']
  },
  experience: [
    { role: 'Freelance Web Developer', company: 'Self-employed', period: 'May 2022 – Present', detail: 'Build responsive websites and practical web projects, using front-end technologies, Git, and deployment workflows.' },
    { role: 'Paid Intern', company: 'AdvanturaLabs', period: 'March 2026 · 2 months', detail: 'Completed a paid internship involving assigned development and technical tasks.' },
    { role: 'Unpaid Intern', company: 'Tech Souls', period: 'September 2026 · 1 month', detail: 'Completed an unpaid internship involving assigned technical tasks.' }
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
  graphicsTopics: [
    ['Perlin Noise','Procedural noise for natural textures and terrain variation.'],
    ['Inverse Kinematics','Joint-chain positioning for character and object movement.'],
    ['Splat Mapping','Blending terrain materials with weight maps.'],
    ['Shaders','GPU programs for materials, lighting, and visual effects.'],
    ['Wind Shader','Procedural motion for foliage and environments.'],
    ['Chunk Streaming','Loading world regions progressively for larger environments.']
  ],
  github: 'https://github.com/syedtayyab44',
  email: 'contact.syedtayyab@gmail.com'
};
export function buildContent() { return { profile, allowedProjectUrls, conceptProjects }; }
