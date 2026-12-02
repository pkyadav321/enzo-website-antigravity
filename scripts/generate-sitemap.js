import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const domain = 'https://theenzomedia.com';

const staticPages = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/services', priority: '0.9', changefreq: 'weekly' },
  { url: '/work', priority: '0.85', changefreq: 'weekly' },
  { url: '/gallery', priority: '0.8', changefreq: 'weekly' },
  { url: '/about', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog', priority: '0.85', changefreq: 'weekly' },
  { url: '/marketing-agency-varanasi', priority: '0.95', changefreq: 'weekly' },
  { url: '/marketing-agency-gonda', priority: '0.95', changefreq: 'weekly' },
  { url: '/marketing-agency-ayodhya', priority: '0.95', changefreq: 'weekly' },
  { url: '/marketing-agency-delhi', priority: '0.95', changefreq: 'weekly' },
  { url: '/marketing-agency-prayagraj', priority: '0.85', changefreq: 'weekly' },
  { url: '/marketing-agency-ghaziabad', priority: '0.85', changefreq: 'weekly' },
  { url: '/digital-marketing-varanasi', priority: '0.8', changefreq: 'weekly' },
  { url: '/google-ads-agency', priority: '0.9', changefreq: 'weekly' },
  { url: '/social-media-marketing', priority: '0.9', changefreq: 'weekly' },
  { url: '/casestudy/sambhala-orchard', priority: '0.85', changefreq: 'monthly' },
  { url: '/privacy-policy', priority: '0.4', changefreq: 'monthly' },
  { url: '/terms-and-conditions', priority: '0.4', changefreq: 'monthly' },
];

const dynamicServices = [
  'performance-ads',
  'social-media',
  'high-converting-video',
  'conversion-web-design',
  'brand-creative',
  'commercial-photography',
  'ai-product-imagery',
  'ooh-advertising',
  'ecommerce-listing',
  'website-development',
].map((id) => ({ url: `/services/${id}`, priority: '0.8', changefreq: 'monthly' }));

const dynamicBlogs = [
  'best-digital-marketing-varanasi-2026',
  'facebook-ads-failing-2026',
  'real-estate-marketing-strategy-2026',
  'website-performance-seo-2026',
  'brand-identity-scaling-business',
  'b2b-lead-generation-strategies',
  'local-seo-ai-trends-2026',
  'ai-importance-2026',
  'performance-creative',
].map((id) => ({ url: `/blog/${id}`, priority: '0.65', changefreq: 'monthly' }));

const dynamicPortfolio = ['social-media', 'brochure', 'print', 'graphics'].map((id) => ({
  url: `/work/${id}`,
  priority: '0.65',
  changefreq: 'monthly',
}));

const allPages = [...staticPages, ...dynamicServices, ...dynamicBlogs, ...dynamicPortfolio];
const uniquePages = Array.from(new Map(allPages.map((p) => [p.url, p])).values());
const today = new Date().toISOString().split('T')[0];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePages
  .map(
    (page) => `  <url>
    <loc>${domain}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

const publicDir = path.resolve(__dirname, '../public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemap);
console.log(`Sitemap generated with ${uniquePages.length} URLs at public/sitemap.xml`);
