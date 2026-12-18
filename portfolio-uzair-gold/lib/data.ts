export const site = {
  name: 'Muhammad Uzair',
  title: 'Amazon Private Label & PPC Specialist',
  brand: 'Uzair',
  headline: 'Amazon Private Label & PPC Specialist',
  description:
    'Muhammad Uzair is an Amazon Private Label & PPC Specialist helping brands grow on Amazon through strategic private label management, PPC campaign optimization, listing SEO, and data-driven brand growth strategies.',
  location: 'Peshawar, Khyber Pakhtunkhwa, Pakistan',
  // Set NEXT_PUBLIC_SITE_URL to your real domain when you deploy.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  linkedin: 'https://www.linkedin.com/in/muhammad-uzair-835081392/',
  years: 3,
  // Contact form: set these in .env.local (see .env.example)
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  // Put your CV at public/Muhammad-Uzair-CV.pdf and the Download CV button appears automatically.
  cvFile: 'Muhammad-Uzair-CV.pdf',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const expertise = [
  'Amazon Private Label & Brand Growth',
  'PPC Campaign Management',
  'Listing Optimization & SEO',
  'PPC Campaign Auditing',
];

export const skillTiles: { name: string; sub: string; level: number; image?: string; brand?: 'amazon' | 'alibaba' }[] = [
  { name: 'Product Research', sub: 'Niche & demand', level: 95, image: '/skills/research.svg' },
  { name: 'Listing SEO', sub: 'Amazon SEO', level: 94, image: '/skills/listing.svg' },
  { name: 'PPC', sub: 'Ad management', level: 90, image: '/skills/ppc.svg' },
  { name: 'Sourcing', sub: 'China & global', level: 92, brand: 'alibaba' },
  { name: 'A+ Content', sub: 'Brand content', level: 88, image: '/skills/aplus.svg' },
  { name: 'Storefront', sub: 'Design', level: 86, image: '/skills/storefront.svg' },
  { name: 'Market Analysis', sub: 'Competitors', level: 92, image: '/skills/market.svg' },
  { name: 'Keyword Research', sub: 'Search intent', level: 93, image: '/skills/keyword.svg' },
  { name: 'Account Management', sub: 'FBA operations', level: 90, brand: 'amazon' },
  { name: 'E-commerce SEO', sub: 'Optimization', level: 88, image: '/skills/ecomseo.svg' },
];

export const aboutPoints = [
  'Research-First Product Launches',
  'Listing SEO That Converts',
  'Data-Driven PPC Management',
  'Reliable China Sourcing',
];

// Result cards: what I deliver. Add real numbers (e.g. "ACoS down 30%") to `result` once you have them.
export const projects = [
  {
    title: 'Product Research & Launch',
    tag: 'Research',
    description: 'Niche analysis, demand and competition checks, plus patent and trademark research before any money is spent.',
    tech: ['Niche Analysis', 'Patent Check', 'Trademark'],
    image: '/projects/research.jpg',
  },
  {
    title: 'Listing SEO & A+ Content',
    tag: 'Conversion',
    description: 'Keyword-rich titles, bullets and A+ content that rank higher and turn more visitors into buyers.',
    tech: ['Amazon SEO', 'Keywords', 'A+ Content'],
    image: '/projects/listing.jpg',
  },
  {
    title: 'PPC Campaign Management',
    tag: 'Advertising',
    description: 'Structured Amazon ad campaigns built to lower wasted spend and scale profitable sales.',
    tech: ['PPC', 'SEM', 'Optimization'],
    image: '/projects/ppc.jpg',
  },
  {
    title: 'China Sourcing & Procurement',
    tag: 'Sourcing',
    description: 'Supplier discovery, comparison and procurement to get quality products at the right cost.',
    tech: ['Sourcing', 'Procurement', 'Global Sourcing'],
    image: '/projects/sourcing.jpg',
  },
].map((p) => ({ ...p, href: site.linkedin }));

export const experience = [
  {
    badge: 'EC',
    role: 'Ecommerce Specialist',
    org: 'Self Employed',
    period: `${site.years} years`,
    points: [
      'Manage and scale Amazon FBA businesses across multiple marketplaces.',
      'Run product research, listing SEO, A+ content and PPC for client and own brands.',
      'Source products from China, from supplier search to procurement.',
      'Brand owner in the US Amazon marketplace.',
    ],
  },
  {
    badge: 'BS',
    role: "Bachelor's in Computer Science",
    org: 'Wisdom Science School and College',
    period: '2019 – 2023',
    points: ['Computer science foundation that supports a data-driven, analytical approach to Amazon.'],
  },
];

export const services = [
  { icon: 'search', title: 'Amazon Product Research', text: 'Find profitable, low-competition products using niche analysis, demand data and competitor insights.' },
  { icon: 'filetext', title: 'Listing SEO & Optimization', text: 'Keyword-rich titles, bullets and descriptions that rank higher and convert more visitors.' },
  { icon: 'target', title: 'PPC Management', text: 'Data-driven Amazon advertising that lowers ACoS and scales profitable sales.' },
  { icon: 'ship', title: 'Product Sourcing from China', text: 'Reliable supplier discovery, negotiation and procurement for quality products at the right cost.' },
  { icon: 'palette', title: 'A+ Content & Storefront Design', text: 'Premium brand content and storefronts that build trust and lift conversion rates.' },
  { icon: 'package', title: 'Complete FBA Account Management', text: 'End-to-end management of your Amazon business across multiple marketplaces.' },
] as const;

// TODO: replace with real client feedback before going live.
export const testimonials = [
  { quote: 'Replace this with a real quote from a client about your product research or listing results.', name: 'Client name', role: 'Amazon seller' },
  { quote: 'Add feedback about your PPC management and communication here.', name: 'Client name', role: 'Brand owner' },
  { quote: 'Add feedback about your sourcing or full account management here.', name: 'Client name', role: 'Amazon seller' },
];

// Achievement counters. Only enter real, verifiable numbers; leave `null` to show "—" until you have one.
// "Products Launched" is calculated automatically from lib/portfolio.ts.
export const stats: { key: string; label: string; value: number | null; suffix?: string }[] = [
  { key: 'students', label: 'Students Trained', value: null },
  { key: 'projects', label: 'Projects Completed', value: null },
  { key: 'launched', label: 'Products Launched', value: null },
  { key: 'reviews', label: 'Positive Client Reviews', value: null },
];
