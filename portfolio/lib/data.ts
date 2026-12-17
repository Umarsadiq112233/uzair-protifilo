export const site = {
  name: 'Umar Sadiq',
  title: 'Flutter & Mobile App Developer',
  description:
    'Umar Sadiq is a Flutter & Mobile App Developer from Islamabad, Pakistan with 4 years of experience building fast, beautiful cross-platform apps with Flutter, Dart, Firebase, Supabase, Node.js and Next.js.',
  location: 'Islamabad, Pakistan',
  url: 'https://portfolio-fc84f.firebaseapp.com',
  github: 'https://github.com/Umarsadiq112233',
  linkedin: 'https://www.linkedin.com/in/umar-sadiq-2801b9447',
  years: 4,
  // Contact form: set these in .env.local (see .env.example)
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'umarsadiq112233@gmail.com',
  // Put your CV at public/Umar-Sadiq-CV.pdf and the Download CV button appears automatically.
  cvFile: 'Umar-Sadiq-CV.pdf',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const roles = [
  'Flutter & Mobile App Developer',
  'Flutter Developer',
  'Firebase & Supabase Engineer',
  'Next.js Developer',
];

export const stats = [
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 1, suffix: '', label: 'Published app' },
  { value: 6, suffix: '', label: 'Core technologies' },
  { value: 100, suffix: '%', label: 'Commitment' },
];

export const skillTiles = [
  { name: 'Flutter', sub: 'Dart', icon: 'flutter', color: '#54c5f8', level: 95 },
  { name: 'Dart', sub: 'Language', icon: 'code', color: '#2dd4bf', level: 92 },
  { name: 'Firebase', sub: 'Backend', icon: 'flame', color: '#ffca28', level: 90 },
  { name: 'Supabase', sub: 'Postgres', icon: 'zap', color: '#3ecf8e', level: 85 },
  { name: 'Node.js', sub: 'Runtime', icon: 'hexagon', color: '#8cc84b', level: 80 },
  { name: 'Next.js', sub: 'Web', icon: 'triangle', color: '#e2e8f0', level: 78 },
  { name: 'REST APIs', sub: 'Integration', icon: 'webhook', color: '#f472b6', level: 88 },
  { name: 'State Management', sub: 'Bloc / Provider', icon: 'layers', color: '#a78bfa', level: 88 },
  { name: 'Clean Architecture', sub: 'Scalable code', icon: 'boxes', color: '#60a5fa', level: 85 },
  { name: 'Git & GitHub', sub: 'Version control', icon: 'git', color: '#fb923c', level: 90 },
];

export const projects = [
  {
    title: 'Bull Fitness',
    tag: 'Published App',
    description:
      'A fitness app published on the store: workouts, progress tracking and a smooth, native-feeling experience built with Flutter and a Firebase backend.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    image: '/projects/bull-fitness.svg',
    href: site.github,
  },
  {
    title: 'Developer Portfolio',
    tag: 'Web',
    description:
      'This site: a performance-first portfolio built with Next.js, TypeScript, Tailwind CSS and Framer Motion, hosted on Firebase.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    image: '/projects/portfolio.svg',
    href: site.url,
  },
  // TODO: replace the two entries below with your real projects (keep the same shape).
  {
    title: 'Realtime Chat App',
    tag: 'Mobile',
    description:
      'Cross-platform chat with realtime messaging, authentication and push notifications powered by Supabase.',
    tech: ['Flutter', 'Supabase'],
    image: '/projects/chat.svg',
    href: site.github,
  },
  {
    title: 'REST API & Admin Dashboard',
    tag: 'Full-stack',
    description:
      'Node.js API with a Next.js admin dashboard to manage app content, users and analytics.',
    tech: ['Node.js', 'Next.js', 'Firebase'],
    image: '/projects/dashboard.svg',
    href: site.github,
  },
];

export const experience = [
  {
    badge: 'FL',
    role: 'Flutter & Mobile App Developer',
    org: 'Freelance & Independent',
    period: '2021 – Present',
    points: [
      'Design, build and ship cross-platform Android & iOS apps with Flutter and Dart.',
      'Integrate Firebase and Supabase for auth, databases, storage and push notifications.',
      'Build Node.js APIs and Next.js web companions for the apps I deliver.',
    ],
  },
  {
    badge: 'BF',
    role: 'Creator of Bull Fitness',
    org: 'Published on the app store',
    period: 'Published',
    points: [
      'Took the app from idea to store release: UI, state management, backend and publishing.',
      'Focused on smooth 60fps animations and a clean, maintainable architecture.',
    ],
  },
];

export const services = [
  { icon: 'smartphone', title: 'Flutter App Development', text: 'Beautiful, high-performance Android & iOS apps from a single codebase.' },
  { icon: 'flame', title: 'Firebase Integration', text: 'Authentication, Firestore, Cloud Functions, storage and push notifications.' },
  { icon: 'database', title: 'Supabase Backends', text: 'Postgres, realtime, row-level security and auth for modern apps.' },
  { icon: 'server', title: 'Node.js APIs', text: 'Secure, scalable REST APIs and server logic for your product.' },
  { icon: 'globe', title: 'Next.js Websites', text: 'Fast, SEO-friendly websites and dashboards with Next.js.' },
  { icon: 'rocket', title: 'Store Publishing', text: 'App Store & Google Play release, signing, listings and updates.' },
] as const;

// TODO: replace with real client feedback before going live.
export const testimonials = [
  {
    quote: 'Replace this with a real quote from a client or colleague about working with you.',
    name: 'Client name',
    role: 'Role, Company',
  },
  {
    quote: 'Add feedback about communication, delivery speed and code quality here.',
    name: 'Client name',
    role: 'Role, Company',
  },
  {
    quote: 'Add feedback about the Bull Fitness app or another project here.',
    name: 'Client name',
    role: 'Role, Company',
  },
];
