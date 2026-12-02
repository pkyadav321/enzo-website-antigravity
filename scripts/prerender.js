import puppeteer from 'puppeteer';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
const distPath = path.resolve(__dirname, '../dist');

app.use(express.static(distPath));
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const routes = [
  '/',
  '/services',
  '/work',
  '/gallery',
  '/about',
  '/blog',
  '/privacy-policy',
  '/terms-and-conditions',
  '/digital-marketing-varanasi',
  '/google-ads-agency',
  '/social-media-marketing',
  '/marketing-agency-varanasi',
  '/marketing-agency-ayodhya',
  '/marketing-agency-gonda',
  '/marketing-agency-delhi',
  '/marketing-agency-prayagraj',
  '/marketing-agency-ghaziabad',
  '/services/performance-ads',
  '/services/social-media',
  '/services/high-converting-video',
  '/services/conversion-web-design',
  '/services/brand-creative',
  '/services/commercial-photography',
  '/services/ai-product-imagery',
  '/services/ooh-advertising',
  '/services/ecommerce-listing',
  '/services/website-development',
  '/blog/best-digital-marketing-varanasi-2026',
  '/blog/facebook-ads-failing-2026',
  '/blog/real-estate-marketing-strategy-2026',
  '/blog/website-performance-seo-2026',
  '/blog/brand-identity-scaling-business',
  '/blog/b2b-lead-generation-strategies',
  '/blog/local-seo-ai-trends-2026',
  '/blog/ai-importance-2026',
  '/blog/performance-creative',
  '/casestudy/sambhala-orchard',
];

(async () => {
  if (process.env.SKIP_PRERENDER === 'true') {
    console.log('Skipping prerender (SKIP_PRERENDER=true).');
    return;
  }

  const server = app.listen(PORT, async () => {
    try {
      const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
      const page = await browser.newPage();

      for (const route of routes) {
        await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });
        await page.evaluate(() => {
          document.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach((el) => el.classList.add('visible'));
        });
        const html = await page.content();
        const filePath = route === '/' ? path.join(distPath, 'index.html') : path.join(distPath, route, 'index.html');
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, html);
      }

      await browser.close();
      console.log(`Prerendered ${routes.length} routes successfully.`);
    } catch (e) {
      console.warn('Prerender skipped/failed (falling back to SPA dist):', e.message);
    } finally {
      server.close();
    }
  });
})();
