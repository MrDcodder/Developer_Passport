import {
  GitHubRepo,
  GitHubUser,
  ProjectMeta,
  ResumeProfile,
  VisaStamp,
} from '../types/passport';

export const PASSPORT_ASSETS = {
  coverTexture: '/src/assets/images/passport_cover_texture_1797920695186.jpg',
  indiaEmblem: '/src/assets/images/india_builder_emblem_1797920695928.jpg',
  paperGuilloche: '/src/assets/images/passport_paper_guilloche_1797920695471.jpg',
  developerPortrait: '/src/assets/images/developer_portrait_photo_1797920695667.jpg',
  deskBackdrop: '/src/assets/images/desk_backdrop_dark_1797920697488.jpg',
} as const;

export const DEFAULT_PROFILE: ResumeProfile = {
  fullName: 'Diwyesh Nerkar',
  surname: 'NERKAR',
  givenNames: 'DIWYESH',
  handle: 'MrDcodder',
  passportNo: 'IN-22CO73-DN',
  nationality: 'INDIAN',
  originTag: 'GOA, INDIA',
  roleTitle: 'Full-Stack Developer & Computer Engineering Student',
  placeOfBase: 'ASSAGAO, GOA, INDIA',
  issuingAuthority: 'AIEM · GOA UNIVERSITY',
  dateOfIssue: '19 JUN 2023',
  statusLabel: 'OPEN FOR ROLES & COLLABORATION',
  email: '22co73@aiemgoa.ac.in',
  phone: '',
  linkedinUrl: 'https://www.linkedin.com/in/diwyesh-nerkar-69b7a8145/',
  githubUrl: 'https://github.com/MrDcodder',
  portfolioUrl: 'https://mrdcodder.github.io/Profile_cli/',
  summary:
    'Computer Engineering student at Agnel Institute of Engineering and Management (AIEM), Goa. I build end-to-end web and applied AI systems across interfaces, APIs, authentication, databases, and 3D workspaces — turning practical ideas into shipped software.',
  portraitSource: 'github',
  customPortraitDataUrl: null,
  education: [
    {
      id: 'edu-aiem',
      institution: 'Agnel Institute of Engineering and Management (AIEM)',
      degree: 'B.E. in Computer Engineering',
      period: '2022 – 2026',
      location: 'Assagao, Bardez, Goa, India',
      score: 'Roll No. 22CO73',
      details:
        'Affiliated with Goa University (formerly AITD). Focused on full-stack web systems, applied AI, computer networks, database design, and software engineering.',
    },
  ],
  experience: [
    {
      id: 'exp-bridgeaura',
      role: 'Software Engineering Intern',
      organization: 'BridgeAura by Fluxatic Global',
      period: 'Oct – Nov 2026',
      location: 'Remote / India',
      highlights: [
        'Engineered Venture Vision, a full-stack startup strategy diagnostic platform with an interactive 3D perspective card-deck interface.',
        'Built a 36-question, 5-stage readiness workflow (Customer, Owner, Market, Investor, Finance) with Express/TypeScript autosave APIs and Qwen3 4B synthesis.',
        'Delivered executive dossier reporting, customizable perspective weights, hybrid thinking inspection, and JSON export.',
      ],
    },
    {
      id: 'exp-codealpha',
      role: 'Full-Stack Developer Intern',
      organization: 'CodeAlpha Internship Program',
      period: 'Jul 2026',
      location: 'Remote / India',
      highlights: [
        'Built Luxe Retail Fullstack, an end-to-end e-commerce web application powered by Node.js, Express, and SQLite.',
        'Implemented JWT & bcrypt authentication, role-based access control, product filtering, cart/checkout flow, order history, and admin reporting.',
      ],
    },
    {
      id: 'exp-builder',
      role: 'Independent Builder & Project Lead',
      organization: 'Open Source / GitHub (@MrDcodder)',
      period: '2023 – Present',
      location: 'Goa, India',
      highlights: [
        'Architected GenCAD.AI, a local-first AI-assisted CAD workspace integrating Next.js, Three.js, Python/FastAPI, FreeCAD, PostgreSQL/MinIO, and Docker.',
        'Shipped URITOMO (full-stack social platform) and Profile_cli (Linux desktop-style live GitHub portfolio deployed via GitHub Actions).',
      ],
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS', 'SQL', 'PHP'],
    },
    {
      category: 'Frontend & 3D',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Three.js', 'Vite'],
    },
    {
      category: 'Backend & Data',
      items: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'SQLite', 'MongoDB', 'MinIO'],
    },
    {
      category: 'Systems & Security',
      items: ['JWT', 'Google OAuth', 'bcrypt', 'Docker Compose', 'Git', 'FreeCAD'],
    },
  ],
  interests: [
    'Software & Web Engineering',
    'Applied AI Systems',
    'Computer Networks',
    'UI/UX Architecture',
    'Digital Innovation',
    'Entrepreneurship',
  ],
  certifications: [
    'CodeAlpha Full-Stack Development Internship',
    'BridgeAura (Fluxatic Global) Internship Project',
  ],
};

export const PROJECT_DOSSIERS: Record<string, ProjectMeta> = {
  'GenCAD.AI': {
    title: 'GenCAD.AI',
    category: 'Applied AI · 3D CAD Workspace',
    summary:
      'Local-first AI-assisted CAD workspace for generating, inspecting, and exporting mechanical parts and assemblies from natural language prompts.',
    architecture: [
      'Next.js & Three.js interactive 3D assembly viewer supporting STEP, IGES, STL, OBJ, 3MF, and DXF export.',
      'Python / FastAPI local LLM CAD backend powered by llama.cpp-compatible GGUF models and FreeCAD/OpenCASCADE conversion.',
      'Email/password and Google OAuth authentication, session revocation, per-user isolation, and PostgreSQL + MinIO shared storage.',
      'Containerized Docker Compose deployment with Playwright, Node test runner, and backup/restore validation scripts.',
    ],
    stack: ['Python', 'TypeScript', 'Next.js', 'Three.js', 'FastAPI', 'FreeCAD', 'PostgreSQL', 'Docker'],
    stampCode: 'CAD-AI',
    year: '2026',
  },
  BridgeAura_Inernship_Project: {
    title: 'Venture Vision (BridgeAura)',
    category: 'Internship · Strategy Platform',
    summary:
      'Full-stack startup readiness diagnostic and synthesis application created during the internship at BridgeAura by Fluxatic Global.',
    architecture: [
      'Interactive 3D perspective card-deck workspace supporting sign-in, founder registration, and instant guest exploration.',
      'Idea-first keyword framing powering a 36-question diagnostic across Customer, Owner, Market, Investor, and Finance stages.',
      'Express + TypeScript backend featuring deterministic 36-vector scoring and Qwen3 4B hybrid-thinking roadmap synthesis.',
      'Executive dossier report with customer journey mapping, weight parameter tuning, and JSON export.',
    ],
    stack: ['TypeScript', 'Express', 'Qwen3 4B', 'HTML5 Canvas', 'REST API'],
    stampCode: 'BRG-IN',
    year: '2026',
  },
  Profile_cli: {
    title: 'Profile_cli',
    category: 'Frontend · Interactive Portfolio',
    summary:
      'A Linux desktop-style interactive developer portfolio that fetches live GitHub profile and repository data directly in the browser.',
    architecture: [
      'Zero-backend static React + Vite + TypeScript architecture deployed automatically via GitHub Actions to GitHub Pages.',
      'Interactive terminal shell commands paired with desktop window components backed by live public GitHub API calls.',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'GitHub API', 'GitHub Actions'],
    stampCode: 'CLI-GH',
    year: '2026',
  },
  Mini_Social_Media_App_URITOMO: {
    title: 'URITOMO Social App',
    category: 'Full-Stack · Social Platform',
    summary:
      'Full-stack mini social media platform featuring user onboarding, posts, comments, likes, search, messages, and notifications.',
    architecture: [
      'Express backend with SQLite persistence, JWT authentication, and structured REST API routes and controllers.',
      'Responsive Tailwind frontend covering login/signup, profile management, feed interactions, and image uploads.',
    ],
    stack: ['JavaScript', 'Express', 'SQLite', 'JWT', 'Tailwind CSS', 'HTML'],
    stampCode: 'URI-FS',
    year: '2026',
  },
  E_Commerce_Full_stack: {
    title: 'Luxe Retail Fullstack',
    category: 'Internship · E-Commerce',
    summary:
      'End-to-end e-commerce storefront developed for the CodeAlpha Internship Program with auth, cart, checkout, and order tracking.',
    architecture: [
      'Node.js, Express, and SQLite server with seeded demo catalog, user accounts, and order management.',
      'JWT + bcrypt authentication and role-based access control protecting checkout and admin reporting views.',
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'JWT', 'bcrypt', 'JavaScript'],
    stampCode: 'CDA-EC',
    year: '2026',
  },
  'E-Commerce_Full_stack': {
    title: 'Luxe Retail Fullstack',
    category: 'Internship · E-Commerce',
    summary:
      'End-to-end e-commerce storefront developed for the CodeAlpha Internship Program with auth, cart, checkout, and order tracking.',
    architecture: [
      'Node.js, Express, and SQLite server with seeded demo catalog, user accounts, and order management.',
      'JWT + bcrypt authentication and role-based access control protecting checkout and admin reporting views.',
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'JWT', 'bcrypt', 'JavaScript'],
    stampCode: 'CDA-EC',
    year: '2026',
  },
  'E-commerce_Site': {
    title: 'Electronics E-Commerce Site',
    category: 'Web · Skill Project',
    summary:
      'Front-to-back electronics e-commerce mini project built to sharpen core web layout, catalog styling, and PHP server logic.',
    architecture: [
      'Custom CSS responsive storefront combined with PHP backend handlers and modular HTML product pages.',
    ],
    stack: ['HTML', 'CSS', 'PHP'],
    stampCode: 'ELC-WEB',
    year: '2026',
  },
  'MrDcodder.github.io': {
    title: 'Personal Portfolio Website',
    category: 'Frontend · Web Showcase',
    summary:
      'Single-page developer portfolio featuring GSAP scroll choreography, live GitHub repository cards, and contact links.',
    architecture: [
      'Static HTML/CSS/JS site hosted on GitHub Pages consuming GitHub public REST endpoints for live repository counts.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'GitHub API'],
    stampCode: 'WEB-IO',
    year: '2026',
  },
  MrDcodder: {
    title: 'GitHub Profile System',
    category: 'Automation · Python',
    summary:
      'GitHub profile README paired with Python-generated light/dark adaptive SVG artwork showcasing projects and core stack.',
    architecture: [
      'Python script rendering theme-aware vector identity banners embedded cleanly via HTML picture media queries.',
    ],
    stack: ['Python', 'SVG', 'Markdown'],
    stampCode: 'PY-ID',
    year: '2026',
  },
};

export const INITIAL_STAMPS: VisaStamp[] = [
  {
    id: 'stamp-aiem',
    code: 'GOA · AIEM',
    title: 'ENTRY ADMITTED',
    subtitle: 'B.E. Computer Engineering',
    date: 'AUG 2022',
    authority: 'Goa University',
    shape: 'round',
    tone: 'navy',
    rotation: -8,
  },
  {
    id: 'stamp-github',
    code: 'GH · IND',
    title: 'ISSUED @MRDCODDER',
    subtitle: 'Developer Registry Active',
    date: '19 JUN 2023',
    authority: 'GitHub Public Ledger',
    shape: 'rect',
    tone: 'indigo',
    rotation: 5,
  },
  {
    id: 'stamp-codealpha',
    code: 'CDA · FS',
    title: 'CLEARED INTERN',
    subtitle: 'CodeAlpha Full-Stack',
    date: '31 JUL 2026',
    authority: 'E-Commerce Verified',
    shape: 'oval',
    tone: 'emerald',
    rotation: -5,
  },
  {
    id: 'stamp-uritomo',
    code: 'URI · SQL',
    title: 'SHIPPED v1',
    subtitle: 'Social Media Platform',
    date: '31 JUL 2026',
    authority: 'Express · JWT',
    shape: 'hex',
    tone: 'crimson',
    rotation: 7,
  },
  {
    id: 'stamp-bridgeaura',
    code: 'BRG · FLX',
    title: 'VERIFIED BUILD',
    subtitle: 'BridgeAura · Venture Vision',
    date: '20 NOV 2026',
    authority: 'Fluxatic Global',
    shape: 'rect',
    tone: 'saffron',
    rotation: -6,
  },
  {
    id: 'stamp-gencad',
    code: 'CAD · 3D',
    title: 'DEPARTURE CLEARED',
    subtitle: 'GenCAD.AI Workspace',
    date: '05 DEC 2026',
    authority: 'Python · Three.js',
    shape: 'round',
    tone: 'navy',
    rotation: 9,
  },
];

// Fallback snapshot matching the real live GitHub API data for offline/rate-limit resilience
export const FALLBACK_GITHUB_USER: GitHubUser = {
  login: 'MrDcodder',
  name: 'Diwyesh Nerkar',
  avatar_url: 'https://avatars.githubusercontent.com/u/137088513?v=4',
  html_url: 'https://github.com/MrDcodder',
  bio: 'Full-stack developer and Computer Engineering student at AIEM, Goa.',
  public_repos: 11,
  followers: 1,
  following: 1,
  created_at: '2023-06-19T15:09:33Z',
  hireable: true,
  blog: '',
  location: 'Goa, India',
};

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 1434753336,
    name: 'GenCAD.AI',
    full_name: 'MrDcodder/GenCAD.AI',
    html_url: 'https://github.com/MrDcodder/GenCAD.AI',
    description:
      'A Gen AI Backed CAD assistant, made purely for creating small parts/assemblies. For larger models, it is a chat based natural language to CAD model generation project.',
    fork: false,
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 4200,
    topics: [],
    created_at: '2026-10-26T18:05:12Z',
    updated_at: '2026-12-05T20:34:14Z',
    pushed_at: '2026-12-05T20:34:14Z',
    default_branch: 'main',
  },
  {
    id: 1453600001,
    name: 'BridgeAura_Inernship_Project',
    full_name: 'MrDcodder/BridgeAura_Inernship_Project',
    html_url: 'https://github.com/MrDcodder/BridgeAura_Inernship_Project',
    description: 'this is a Project part of the internship project at BridgeAura by Fluxatic Global.',
    fork: false,
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 3,
    watchers_count: 0,
    size: 1850,
    topics: [],
    created_at: '2026-10-04T16:57:33Z',
    updated_at: '2026-11-20T06:12:20Z',
    pushed_at: '2026-11-20T06:12:20Z',
    default_branch: 'main',
  },
  {
    id: 1453600002,
    name: 'Profile_cli',
    full_name: 'MrDcodder/Profile_cli',
    html_url: 'https://github.com/MrDcodder/Profile_cli',
    description: 'Linux desktop-style live GitHub portfolio',
    fork: false,
    homepage: 'https://mrdcodder.github.io/Profile_cli/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 620,
    topics: [],
    created_at: '2026-11-11T06:25:45Z',
    updated_at: '2026-11-12T19:33:16Z',
    pushed_at: '2026-11-12T19:33:16Z',
    default_branch: 'main',
  },
  {
    id: 1453600003,
    name: 'MrDcodder',
    full_name: 'MrDcodder/MrDcodder',
    html_url: 'https://github.com/MrDcodder/MrDcodder',
    description: 'GitHub profile README and profile artwork',
    fork: false,
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 120,
    topics: [],
    created_at: '2026-11-10T16:13:07Z',
    updated_at: '2026-11-10T16:14:06Z',
    pushed_at: '2026-11-10T16:14:06Z',
    default_branch: 'main',
  },
  {
    id: 1453600004,
    name: 'MrDcodder.github.io',
    full_name: 'MrDcodder/MrDcodder.github.io',
    html_url: 'https://github.com/MrDcodder/MrDcodder.github.io',
    description: 'Personal developer portfolio website powered by GSAP and live GitHub API.',
    fork: false,
    homepage: 'https://mrdcodder.github.io',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 210,
    topics: [],
    created_at: '2026-08-31T10:31:42Z',
    updated_at: '2026-08-31T10:41:57Z',
    pushed_at: '2026-08-31T10:41:57Z',
    default_branch: 'main',
  },
  {
    id: 1453600005,
    name: 'E-Commerce_Full_stack',
    full_name: 'MrDcodder/E-Commerce_Full_stack',
    html_url: 'https://github.com/MrDcodder/E-Commerce_Full_stack',
    description:
      'This project is a basic full-stack e-commerce store developed for the CodeAlpha Internship Program with product listings, cart, user authentication, and order management.',
    fork: false,
    homepage: null,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 980,
    topics: [],
    created_at: '2026-07-21T05:11:32Z',
    updated_at: '2026-07-31T17:19:20Z',
    pushed_at: '2026-07-31T17:19:20Z',
    default_branch: 'main',
  },
  {
    id: 1453600006,
    name: 'Mini_Social_Media_App_URITOMO',
    full_name: 'MrDcodder/Mini_Social_Media_App_URITOMO',
    html_url: 'https://github.com/MrDcodder/Mini_Social_Media_App_URITOMO',
    description:
      'Uritomo is a full-stack social media demo with Express/SQLite backend, JWT auth, profile onboarding, posts, search, messages, notifications and polished Tailwind frontend.',
    fork: false,
    homepage: null,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 640,
    topics: [],
    created_at: '2026-07-21T20:22:25Z',
    updated_at: '2026-07-31T17:16:21Z',
    pushed_at: '2026-07-31T17:16:21Z',
    default_branch: 'main',
  },
  {
    id: 1453600007,
    name: 'E-commerce_Site',
    full_name: 'MrDcodder/E-commerce_Site',
    html_url: 'https://github.com/MrDcodder/E-commerce_Site',
    description:
      'this is a mini project for skill development with a topic Electronics-Ecommerce site - complete (front+back)end.',
    fork: false,
    homepage: null,
    language: 'CSS',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    size: 180,
    topics: [],
    created_at: '2026-04-18T14:59:30Z',
    updated_at: '2026-04-18T15:00:51Z',
    pushed_at: '2026-04-18T15:00:51Z',
    default_branch: 'main',
  },
];

export const FALLBACK_REPO_LANGUAGES: Record<string, Record<string, number>> = {
  'GenCAD.AI': {
    Python: 1300741,
    TypeScript: 438822,
    PowerShell: 21339,
    CSS: 19205,
    HTML: 17771,
    JavaScript: 13961,
    Batchfile: 6497,
    Dockerfile: 713,
  },
  Profile_cli: {
    TypeScript: 40241,
    CSS: 25179,
    HTML: 621,
  },
  BridgeAura_Inernship_Project: {
    TypeScript: 267512,
    CSS: 6917,
    HTML: 1491,
  },
  Mini_Social_Media_App_URITOMO: {
    HTML: 115044,
    JavaScript: 46254,
    Batchfile: 502,
  },
  'E-Commerce_Full_stack': {
    HTML: 428576,
    JavaScript: 44170,
    Batchfile: 86,
  },
  'E-commerce_Site': {
    CSS: 12644,
    HTML: 11428,
    PHP: 3257,
  },
  'MrDcodder.github.io': {
    HTML: 34145,
  },
  MrDcodder: {
    Python: 13250,
  },
};

export const REPO_PRIORITY_ORDER = [
  'GenCAD.AI',
  'BridgeAura_Inernship_Project',
  'Profile_cli',
  'Mini_Social_Media_App_URITOMO',
  'E-Commerce_Full_stack',
  'E-commerce_Site',
  'MrDcodder.github.io',
  'MrDcodder',
];

export function formatPassportDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'UNKNOWN';
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${day} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function buildMrzLines(profile: ResumeProfile): [string, string] {
  const clean = (s: string) =>
    s
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '<')
      .replace(/<+/g, '<');

  const surname = clean(profile.surname || 'NERKAR');
  const given = clean(profile.givenNames || 'DIWYESH');
  const line1 = `P<IND${surname}<<${given}`.padEnd(44, '<').slice(0, 44);

  const docNo = clean(profile.passportNo || '22CO73DN').replace(/</g, '').padEnd(9, '<').slice(0, 9);
  const handleCode = clean(profile.handle || 'MRDCODDER').replace(/</g, '').padEnd(14, '<').slice(0, 14);
  const line2 = `${docNo}9IND230619M3006194${handleCode}08`.padEnd(44, '<').slice(0, 44);

  return [line1, line2];
}
