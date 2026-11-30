import { useEffect } from 'react';
import { COMPANY_CONFIG } from '../../config/company';
import { trackPageView } from '../../lib/analytics';

export interface SEOHeadProps {
  title: string;
  description?: string;
  path?: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_KEYWORDS = [
  'best college near vijayanagar',
  'degree colleges near vijayanagar bangalore',
  'top colleges in vijayanagar bangalore',
  'college admissions near vijayanagar',
  'best bba colleges near vijayanagar',
  'best bca colleges near vijayanagar',
  'best bcom colleges near vijayanagar',
  'mba colleges near vijayanagar',
  'mca colleges near vijayanagar',
  'sslc puc coaching vijayanagar',
  'distance education near vijayanagar',
  'educational consultancy vijayanagar bangalore',
  'talent path solutions vijayanagar'
].join(', ');

export const SEOHead = ({
  title,
  description,
  path,
  keywords,
  ogType = 'website',
  ogImage = `${COMPANY_CONFIG.siteUrl}/og-image.jpg`,
  schema
}: SEOHeadProps) => {
  useEffect(() => {
    const fullTitle = `${title} | ${COMPANY_CONFIG.name}`;
    document.title = fullTitle;

    const currentPath = path || window.location.pathname;
    const canonicalUrl = `${COMPANY_CONFIG.siteUrl}${currentPath === '/' ? '' : currentPath}`;
    const descContent = description || COMPANY_CONFIG.shortDescription;
    const keywordsContent = keywords ? `${keywords}, ${DEFAULT_KEYWORDS}` : DEFAULT_KEYWORDS;

    // Helper to update or create meta tags
    const updateOrCreateMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Primary Meta Tags
    updateOrCreateMeta('name', 'description', descContent);
    updateOrCreateMeta('name', 'keywords', keywordsContent);

    // Geo Meta Tags for local SEO ranking (Vijayanagar, Bengaluru)
    updateOrCreateMeta('name', 'geo.region', 'IN-KA');
    updateOrCreateMeta('name', 'geo.placename', 'Vijayanagar, Bengaluru');
    updateOrCreateMeta('name', 'geo.position', '12.9719;77.5305');
    updateOrCreateMeta('name', 'ICBM', '12.9719, 77.5305');

    // Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Open Graph Meta Tags
    updateOrCreateMeta('property', 'og:title', fullTitle);
    updateOrCreateMeta('property', 'og:description', descContent);
    updateOrCreateMeta('property', 'og:url', canonicalUrl);
    updateOrCreateMeta('property', 'og:type', ogType);
    updateOrCreateMeta('property', 'og:image', ogImage);
    updateOrCreateMeta('property', 'og:site_name', COMPANY_CONFIG.name);
    updateOrCreateMeta('property', 'og:locale', 'en_IN');

    // Twitter Card Meta Tags
    updateOrCreateMeta('property', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('property', 'twitter:title', fullTitle);
    updateOrCreateMeta('property', 'twitter:description', descContent);
    updateOrCreateMeta('property', 'twitter:image', ogImage);

    // Dynamic JSON-LD Structured Data
    const existingScript = document.getElementById('dynamic-page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    trackPageView(currentPath, fullTitle);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      const scriptToRemove = document.getElementById('dynamic-page-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, path, keywords, ogType, ogImage, schema]);

  return null;
};
