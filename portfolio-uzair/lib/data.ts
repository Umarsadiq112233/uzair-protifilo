export const site = {
  name: 'Muhammad Uzair',
  title: 'Amazon FBA Guru',
  headline: 'Product Research, Listing SEO & PPC Strategist | Helping Brands Scale on Amazon',
  description:
    'Muhammad Uzair is an Amazon FBA expert from Peshawar, Pakistan with 3 years of experience in product research, listing SEO, PPC management and China sourcing, helping brands scale on Amazon across multiple marketplaces.',
  location: 'Peshawar, Khyber Pakhtunkhwa, Pakistan',
  // Set NEXT_PUBLIC_SITE_URL to your real domain when you deploy.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  linkedin: 'https://www.linkedin.com/in/muhammad-uzair-835081392/',
  years: 3,
  // Contact form: set these in .env.local (see .env.example)
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'results', label: 'Results' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const roles = [
  'Amazon FBA Guru',
  'Product Research Expert',
  'Listing SEO Specialist',
  'PPC Strategist',
];

export const stats = [
  { value: 3, suffix: '+', label: 'Years on Amazon FBA' },
  { value: 6, suffix: '', label: 'Core services' },
  { value: 19, suffix: '', label: 'Specialist skills' },
  { value: 1, suffix: '', label: 'US brand owned' },
];

export const skillGroups = [
  {
    title: 'Research',
    items: [
      { name: 'Amazon Product Research', level: 95 },
      { name: 'Niche & Market Analysis', level: 92 },
      { name: 'Patent & Trademark Research', level: 85 },
    ],
  },
  {
    title: 'Listing & Growth',
    items: [
      { name: 'Listing Optimization & Amazon SEO', level: 94 },
      { name: 'Keyword Research', level: 93 },
      { name: 'PPC Management', level: 90 },
    ],
  },
  {
    title: 'Sourcing & Brand',
    items: [
      { name: 'Product Sourcing (China)', level: 92 },
      { name: 'A+ Content', level: 88 },
      { name: 'Storefront Design', level: 86 },
    ],
  },
];

export const skillChips = [
  'E-commerce Optimization', 'SEM', 'Sales', 'Strategic Sourcing', 'Procurement',
  'Market Research', 'Competitive Analysis', 'Global Sourcing', 'Product Analysis',
];

export const services = [
  { icon: 'search', title: 'Amazon Product Research', text: 'Find profitable, low-competition products using niche analysis, demand data and competitor insights.' },
  { icon: 'filetext', title: 'Listing SEO & Optimization', text: 'Keyword-rich titles, bullets and descriptions that rank higher and convert more visitors.' },
  { icon: 'target', title: 'PPC Management', text: 'Data-driven Amazon advertising campaigns that lower ACoS and scale profitable sales.' },
  { icon: 'ship', title: 'Product Sourcing from China', text: 'Reliable supplier discovery, negotiation and procurement for quality products at the right cost.' },
  { icon: 'palette', title: 'A+ Content & Storefront Design', text: 'Premium brand content and storefronts that build trust and lift conversion rates.' },
  { icon: 'package', title: 'Complete FBA Account Management', text: 'End-to-end management of your Amazon business across multiple marketplaces.' },
] as const;

export const results = [
  { title: 'Multi-marketplace operations', text: 'Managing and scaling Amazon businesses across multiple marketplaces.' },
  { title: 'US brand ownership', text: 'Brand owner on the US marketplace, so I know FBA from the seller side, not only as a consultant.' },
  { title: 'Research-first launches', text: 'Every product starts with niche, competitor, patent and trademark checks before any money is spent.' },
];

export const experience = [
  {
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
];

export const education = [
  {
    degree: "Bachelor's in Computer Science",
    school: 'Wisdom Science School and College',
    period: '2019 – 2023',
  },
];

// TODO: replace with real client feedback before going live.
export const testimonials = [
  { quote: 'Replace this with a real quote from a client about your product research or listing results.', name: 'Client name', role: 'Amazon seller' },
  { quote: 'Add feedback about your PPC management and communication here.', name: 'Client name', role: 'Brand owner' },
  { quote: 'Add feedback about your sourcing or full account management here.', name: 'Client name', role: 'Amazon seller' },
];
