export const allowedProjectUrls = [
  'https://github.com/syedtayyab44/LOOP-AI',
  'https://bubble-pop-game-mu.vercel.app/',
  'https://syed-tayyab.vercel.app/'
];
export const conceptProjects = ['Kevin AI Office','Kevin AI Terminal','Wallet Guard AI','TypeNova','RUSTTOK','NEXUS-AI','Chat','REVERSE-AI','FILLO','ZEX','Lovable-Unlimited'];
export const profile = {
  name: 'Syed Tayyab',
  headline: 'Web Developer · E-Commerce Specialist · AI Project Builder',
  location: 'Lahore, Pakistan',
  summary: 'I build responsive web experiences, work with Shopify e-commerce operations, research B2B leads, and prototype AI-powered tools. My work focuses on practical implementation, clear communication, and honest documentation.',
  skills: {
    'Advanced Technical Skills': ['Responsive web development','Shopify store operations','B2B lead research'],
    'Digital Marketing Skills': ['Product research','Product listings','Basic product SEO','Lead generation'],
    'Programming & Development': ['HTML5','CSS3','JavaScript','React (basic)','Python (intermediate)','C#','ASP.NET','MVC','Razor','SQL Server','Git','GitHub','Node.js (foundational)','API integration (basic)','n8n (basic)'],
    'Professional Skills': ['Problem solving','Technical research','Documentation','Independent learning','Client-focused delivery']
  },
  experience: [
    { role: 'Freelance Web Developer', company: 'Self-employed', period: 'May 2022 – Present', detail: 'Build and maintain responsive websites and small web projects using modern front-end tools and Git-based workflows.' },
    { role: 'Paid Intern', company: 'AdvanturaLabs', period: 'March 2026 · 2 months', detail: 'Completed a paid internship involving assigned development and technical tasks.' },
    { role: 'Unpaid Intern', company: 'Tech Souls', period: 'September 2026 · 1 month', detail: 'Completed an unpaid internship involving assigned technical tasks.' }
  ],
  certifications: [
    ['Deloitte Australia Data Analytics Virtual Experience Program','Forage · December 2026'],
    ['Mastercard Cybersecurity Virtual Experience Program','Forage · December 2026'],
    ['Google Play Store Listing Certificate','Google Play Academy · December 2026'],
    ['Linklaters Hong Kong SAR Commercial Law Job Simulation','Forage · December 2026'],
    ['AWS Solutions Architecture Virtual Experience','Forage · November 2025'],
    ['IBM Python for Data Science (PY0101EN V3)','IBM Cognitive Class · December 2025'],
    ['Data Analysis with Python','freeCodeCamp · November 2025']
  ],
  education: 'Intermediate (FA) — INCOMPLETE. Punjab College, Lahore. Completed first year only.',
  interests: ['AI automation','AI agent development','Full-stack web development','Shopify e-commerce','Python tooling','Developer productivity tools'],
  graphicsTopics: [
    ['Perlin Noise','Procedural noise for natural-looking textures and terrain variation.'],
    ['Inverse Kinematics','Solving joint-chain positions for character and object movement.'],
    ['Splat Mapping','Blending terrain materials using weight maps and surface data.'],
    ['Shaders','GPU programs for rendering materials, lighting, and visual effects.'],
    ['Wind Shader','Animating foliage and environmental elements with procedural wind motion.'],
    ['Chunk Streaming','Loading and unloading world regions to support larger environments.']
  ],
  github: 'https://github.com/syedtayyab44',
  email: 'contact.syedtayyab@gmail.com',
  portfolio: 'https://syed-tayyab.vercel.app/'
};
export function buildContent() { return { profile, allowedProjectUrls, conceptProjects }; }
