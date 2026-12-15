// Personalized GitProfile configuration for Syed Tayyab.
const CONFIG = {
  github: { username: 'syedtayyab44' },
  base: '/',\n  workingOn: [\n    {\n      name: 'NEXUS-AI',\n      description: 'Developing a desktop-first AI assistant with a Dioxus interface, hybrid AI workflows, and local-first data handling.',\n      status: 'In Development',\n      stack: 'Dioxus · Rust · Ollama',\n    },\n    {\n      name: 'Kevin AI Office',\n      description: 'Building a multi-agent workspace concept with an admin dashboard and student management workflows.',\n      status: 'Prototype',\n      stack: 'AI Agents · Dashboard · Automation',\n    },\n    {\n      name: 'Kevin AI Terminal',\n      description: 'Exploring an AI productivity workspace with local API connections, browser extension support, and Telegram alerts.',\n      status: 'In Development',\n      stack: 'AI · APIs · Browser Extension',\n    },\n  ],
  projects: {
    github: {
      display: true,
      header: 'GitHub Projects',
      pinned: ['bubble-pop-game'],
      mode: 'automatic',
      automatic: {
        sortBy: 'updated',
        limit: 12,
        exclude: { forks: true, projects: [] },
      },
      manual: { projects: [] },
    },
    external: {
      header: 'Live Projects',
      projects: [
        {
          title: 'Bubble Pop Game',
          description: 'A browser-based bubble popping game with level and endless modes.',
          link: 'https://bubble-pop-game-mu.vercel.app/',
        },
      ],
    },
  },
  seo: {
    title: 'Syed Tayyab | Web Developer & AI Builder',
    description: 'Portfolio of Syed Tayyab — freelance web developer building responsive websites, web products, and AI-assisted tools.',
    imageURL: 'https://github.com/syedtayyab44.png',
  },
  social: {
    linkedin: '', x: '', mastodon: '', researchGate: '', facebook: '',
    instagram: '', reddit: '', threads: '', youtube: '', udemy: '',
    dribbble: '', behance: '', medium: '', dev: '', stackoverflow: '',
    discord: '', telegram: '', website: 'https://syed-tayyab.vercel.app/',
    phone: '', email: 'contact.syedtayyab@gmail.com',
  },
  resume: { fileUrl: '' },
  skills: [
    'HTML5', 'CSS3', 'JavaScript', 'Python',
    'React.js (Basic)', 'Node.js (Basic)', 'PHP (Basic)', 'SQL (Basic)',
    'Shopify', 'Liquid (Basic)', 'Git', 'GitHub', 'Vercel',
    'WordPress (Basic)', 'API Integration (Basic)',
    'ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'Cursor', 'n8n (Basic)',
  ],
  experiences: [
    {
      company: 'Self-Employed',
      position: 'Freelance Web Developer',
      from: 'May 2022',
      to: 'Present',
      companyLink: 'https://github.com/syedtayyab44',
    },
  ],
  certifications: [
    {
      name: 'Deloitte Australia Data Analytics Virtual Experience Program',
      body: 'Forage — data analytics, Tableau dashboards, data visualization and analysis.',
      year: 'December 2026',
      link: '',
    },
    {
      name: 'Mastercard Cybersecurity Virtual Experience Program',
      body: 'Forage — security awareness, phishing education and cybersecurity communication.',
      year: 'December 2026',
      link: '',
    },
    {
      name: 'Data Analysis with Python',
      body: 'freeCodeCamp Developer Certification · approximately 300 hours.',
      year: 'November 2025',
      link: 'https://freecodecamp.org/certification/syedtayyab/data-analysis-with-python-v7',
    },
    {
      name: 'Python for Data Science',
      body: 'IBM / Cognitive Class · 3 learning hours.',
      year: 'December 2025',
      link: '',
    },
    {
      name: 'AWS Solutions Architecture Virtual Experience',
      body: 'Forage.',
      year: 'November 2025',
      link: '',
    },
  ],
  educations: [
    { institution: 'SA High Science School', degree: 'Matric', from: '2025', to: '2025' },
  ],
  publications: [],
  blog: { source: 'dev', username: '', limit: 2 },
  googleAnalytics: { id: '' },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'dark',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: ['dark', 'night', 'synthwave', 'dracula', 'business', 'black', 'lofi'],
  },
  footer: '',
  enablePWA: false,
};
export default CONFIG;
