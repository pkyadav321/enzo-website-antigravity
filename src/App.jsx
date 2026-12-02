import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PopupModal from './components/PopupModal';
import StickyMobileCTA from './components/StickyMobileCTA';
import Home from './pages/Home';
import useScrollReveal from './hooks/useScrollReveal';

const PortfolioMain = React.lazy(() => import('./pages/PortfolioMain'));
const CategoryPage = React.lazy(() => import('./pages/CategoryPage'));
const About = React.lazy(() => import('./pages/About'));
const ServiceDetail = React.lazy(() => import('./pages/ServiceDetail'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const Blog = React.lazy(() => import('./pages/Blog'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const GalleryPage = React.lazy(() => import('./pages/GalleryPage'));
const DigitalMarketing = React.lazy(() => import('./pages/DigitalMarketing'));
const GoogleAds = React.lazy(() => import('./pages/GoogleAds'));
const SocialMedia = React.lazy(() => import('./pages/SocialMedia'));
const CityLandingPage = React.lazy(() => import('./pages/CityLandingPage'));
const BrandingCaseStudy = React.lazy(() => import('./pages/BrandingCaseStudy'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = React.lazy(() => import('./pages/TermsAndConditions'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const id = hash.replace('#', '');
    const scrollToTarget = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const timer = setTimeout(scrollToTarget, 80);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function setMetaDescription(content) {
  let meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', content);
}

function setCanonicalLink(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function TitleManager() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'Enzo Media | Best Digital Marketing Agency in Varanasi, Gonda, Ayodhya & Delhi NCR',
      '/about': 'About Us | The Enzo Media — Creative Performance Agency',
      '/gallery': 'Work Archive | Enzo Media Creative Portfolio',
      '/blog': 'Blog & Insights | Digital Marketing Guides by Enzo Media',
      '/work': 'Case Studies & Portfolio | Enzo Media',
      '/portfolio': 'Case Studies & Portfolio | Enzo Media',
      '/services': 'All Services | EnZo Media — Digital Marketing & Web Agency',
      '/privacy-policy': 'Privacy Policy | EnZo Media',
      '/terms-and-conditions': 'Terms & Conditions | EnZo Media',
      '/digital-marketing-varanasi': 'Digital Marketing Agency in Varanasi (Banaras) | The Enzo Media',
      '/google-ads-agency': 'Google Ads Agency | High-ROI PPC Management | Enzo Media',
      '/social-media-marketing': 'Social Media Marketing Services | Brand Growth | Enzo Media',
      '/casestudy/sambhala-orchard': 'Sambhala Orchard & Agro Brand Identity Case Study | Enzo Media',
    };

    const descriptions = {
      '/': 'Enzo Media is a creative performance agency helping brands across Varanasi, Gonda, Ayodhya, and Delhi NCR scale with Meta & Google Ads, SEO, branding, and web development.',
      '/about': 'Learn about Enzo Media — a creative performance agency built for measurable revenue growth across Uttar Pradesh and Delhi NCR.',
      '/gallery': 'Explore our creative work archive — social media ads, brochures, print ads, and brand campaigns by The Enzo Media.',
      '/blog': 'Read practical digital marketing, local SEO, real estate lead generation, and paid media guides from The Enzo Media team.',
      '/work': 'Explore Enzo Media brand identity and performance marketing case studies.',
      '/services': 'Explore all 10 services by Enzo Media — Performance Ads, Social Media, Video Production, Web Design, Website Development, AI Product Imagery, and OOH.',
      '/digital-marketing-varanasi': 'Digital marketing agency in Varanasi (Banaras). Helping local businesses grow with Google Ads, Social Media, and Local SEO.',
      '/google-ads-agency': 'High-ROI Google Ads management by Enzo Media. Turning search intent into qualified leads.',
      '/social-media-marketing': 'Editorial social media marketing and Reels production by Enzo Media.',
    };

    const path = location.pathname;
    const canonicalPath = path === '/portfolio' ? '/work' : path === '/' ? '/' : path;
    setCanonicalLink(`https://theenzomedia.com${canonicalPath}`);

    if (path.startsWith('/services/') && path !== '/services') {
      const serviceId = path.split('/')[2];
      const serviceName = serviceId
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      document.title = `${serviceName} | Enzo Media`;
      setMetaDescription(`${serviceName} services by Enzo Media — measurable digital marketing & creative execution across Varanasi, Gonda, Ayodhya & Delhi NCR.`);
    } else if (path.startsWith('/blog/')) {
      // Managed inside BlogPost.jsx
    } else if (path.startsWith('/work/')) {
      document.title = 'Portfolio Category | Enzo Media';
      setMetaDescription('Browse Enzo Media creative work by category — social media, brochures, print ads, and campaign graphics.');
    } else if (path.startsWith('/marketing-agency-')) {
      const cityId = path.replace('/marketing-agency-', '');
      const cityName = cityId.charAt(0).toUpperCase() + cityId.slice(1);
      if (cityId === 'varanasi') {
        document.title = 'Best Digital Marketing Agency in Varanasi (Banaras) | Enzo Media';
        setMetaDescription('Top-rated digital marketing & SEO agency in Varanasi (Banaras). Scale with Google Maps ranking, social media, and performance ads.');
      } else {
        document.title = `Digital Marketing Agency in ${cityName} | Enzo Media`;
        setMetaDescription(`Enzo Media helps ${cityName} businesses scale with performance ads, local SEO, social media, and conversion websites.`);
      }
    } else {
      document.title = titles[path] || 'Enzo Media';
      if (descriptions[path]) setMetaDescription(descriptions[path]);
    }
  }, [location]);

  return null;
}

function AppContent() {
  const location = useLocation();
  useScrollReveal(location.pathname);

  return (
    <div className="bg-background selection:bg-primary selection:text-white" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <PopupModal />
      <ScrollToTop />
      <TitleManager />

      <main style={{ flex: 1 }}>
        <React.Suspense fallback={<div style={{ minHeight: '80vh', background: 'var(--background)' }} />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/work" element={<PortfolioMain />} />
            <Route path="/portfolio" element={<PortfolioMain />} />
            <Route path="/work/:category" element={<CategoryPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:postId" element={<BlogPost />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/digital-marketing-varanasi" element={<DigitalMarketing />} />
            <Route path="/google-ads-agency" element={<GoogleAds />} />
            <Route path="/social-media-marketing" element={<SocialMedia />} />
            <Route path="/marketing-agency-varanasi" element={<CityLandingPage />} />
            <Route path="/marketing-agency-gonda" element={<CityLandingPage />} />
            <Route path="/marketing-agency-ayodhya" element={<CityLandingPage />} />
            <Route path="/marketing-agency-delhi" element={<CityLandingPage />} />
            <Route path="/marketing-agency-prayagraj" element={<CityLandingPage />} />
            <Route path="/marketing-agency-ghaziabad" element={<CityLandingPage />} />
            <Route path="/marketing-agency/:cityId" element={<CityLandingPage />} />
            <Route path="/casestudy/sambhala-orchard" element={<BrandingCaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </React.Suspense>
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
