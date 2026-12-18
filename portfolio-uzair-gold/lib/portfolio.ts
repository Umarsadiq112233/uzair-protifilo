/**
 * AMAZON MARKETPLACE PORTFOLIO: edit this file to manage the whole section.
 *
 * - Launch count on each marketplace card = `launches` if you set it, otherwise the number of items in `products`.
 * - To add a product: copy the template at the bottom into the right marketplace's `products` array and fill it in.
 * - Put images in /public/portfolio and refer to them as '/portfolio/your-image.png'.
 * - Only enter real, verifiable results. Empty `results` simply hides that block.
 */

export type Metric = { label: string; value: string };

export type Product = {
  slug: string; // used in the URL, lowercase-with-dashes
  name: string;
  category: string;
  image: string; // card + hero image
  gallery?: { src: string; caption: string }[];
  summary: string;
  launch: { date?: string; asin?: string; price?: string; notes?: string[] };
  listing: string[]; // listing optimization work
  ppc: string[]; // PPC strategy
  results: Metric[]; // actual performance results
};

export type Marketplace = {
  slug: string;
  name: string;
  short: string;
  flag: string; // ISO country code for the flag image
  domain: string;
  blurb: string;
  launches?: number; // optional manual override of the launch count
  proof?: { src: string; caption: string }[]; // Seller Central screenshots shown on the marketplace page
  products: Product[];
};

export const marketplaces: Marketplace[] = [
  {
    slug: 'uae',
    name: 'Amazon UAE',
    short: 'UAE',
    flag: 'ae',
    domain: 'amazon.ae',
    blurb: 'Private label launches and PPC for the fast-growing UAE marketplace.',
    proof: [{ src: '/portfolio/uae-seller-app.png', caption: 'Amazon Seller app, UAE marketplace (AED)' }],
    products: [],
  },
  {
    slug: 'saudi-arabia',
    name: 'Amazon Saudi Arabia',
    short: 'KSA',
    flag: 'sa',
    domain: 'amazon.sa',
    blurb: 'Launch strategy and advertising for Amazon.sa, built around local search behaviour.',
    products: [],
  },
  {
    slug: 'usa',
    name: 'Amazon USA',
    short: 'USA',
    flag: 'us',
    domain: 'amazon.com',
    blurb: 'Brand-owner experience in the most competitive Amazon marketplace.',
    products: [],
  },
  {
    slug: 'uk',
    name: 'Amazon UK',
    short: 'UK',
    flag: 'gb',
    domain: 'amazon.co.uk',
    blurb: 'Listing SEO and PPC for UK customers.',
    products: [],
  },
  {
    slug: 'canada',
    name: 'Amazon Canada',
    short: 'Canada',
    flag: 'ca',
    domain: 'amazon.ca',
    blurb: 'Private label growth and ad optimization on Amazon.ca.',
    proof: [{ src: '/portfolio/canada-seller-app.webp', caption: 'Amazon Seller app, Canada marketplace (CAD)' }],
    products: [],
  },
];

/* ------------------------------------------------------------------
   TEMPLATE: copy into a marketplace's `products` array

  {
    slug: 'example-product',
    name: 'Product name',
    category: 'Home & Kitchen',
    image: '/portfolio/example.jpg',
    gallery: [{ src: '/portfolio/example-2.jpg', caption: 'What this image shows' }],
    summary: 'One or two sentences about the product and the goal.',
    launch: { date: 'March 2025', asin: 'B0XXXXXXXX', price: 'AED 99', notes: ['Launch note'] },
    listing: ['Keyword research and title', 'Bullets and A+ content'],
    ppc: ['Auto + manual campaign structure', 'Bid and negative keyword strategy'],
    results: [{ label: 'ACoS', value: '24%' }],
  },
------------------------------------------------------------------- */

export const getMarketplace = (slug: string) => marketplaces.find((m) => m.slug === slug);
export const getProduct = (m: Marketplace, slug: string) => m.products.find((p) => p.slug === slug);
export const launchCount = (m: Marketplace) => m.launches ?? m.products.length;
export const totalLaunches = () => marketplaces.reduce((n, m) => n + launchCount(m), 0);
