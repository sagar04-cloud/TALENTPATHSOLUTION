import { useEffect, useRef } from 'react';
import { COMPANY_CONFIG } from '../../config/company';
import { trackPageView } from '../../lib/analytics';

export interface SEOHeadProps {
  title: string;
  description?: string;
  path?: string;
  keywords?: string;
  ogType?: 'website' | 'article' | string;
  ogImage?: string;
  noIndex?: boolean;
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

function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  if (withoutQuery === '/') return '/';
  return withoutQuery.endsWith('/') ? withoutQuery.slice(0, -1) : withoutQuery;
}

function resolveAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const cleanPath = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${COMPANY_CONFIG.siteUrl}${cleanPath}`;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function buildBreadcrumbSchema(currentPath: string, title: string): Record<string, unknown> | null {
  if (currentPath === '/') return null;
  const cleanLabel = title.split('|')[0].trim();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${COMPANY_CONFIG.siteUrl}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: cleanLabel,
        item: `${COMPANY_CONFIG.siteUrl}${currentPath}`
      }
    ]
  };
}

export const SEOHead = ({
  title,
  description,
  path,
  keywords,
  ogType = 'website',
  ogImage = `${COMPANY_CONFIG.siteUrl}/og-image.jpg`,
  noIndex = false,
  schema
}: SEOHeadProps) => {
  const lastTrackedRef = useRef<string>('');
  const serializedSchema = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    const hasBrandSuffix = title.toLowerCase().includes(COMPANY_CONFIG.name.toLowerCase());
    const fullTitle = hasBrandSuffix ? title : `${title} | ${COMPANY_CONFIG.name}`;
    document.title = fullTitle;

    const currentPath = normalizePath(path || window.location.pathname);
    const canonicalUrl = `${COMPANY_CONFIG.siteUrl}${currentPath === '/' ? '/' : currentPath}`;
    const descContent = (description || COMPANY_CONFIG.shortDescription).trim();
    const keywordsContent = keywords ? `${keywords}, ${DEFAULT_KEYWORDS}` : DEFAULT_KEYWORDS;
    const resolvedOgImage = resolveAbsoluteUrl(ogImage);
    const robotsDirective = noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    // Primary Meta Tags
    upsertMeta('meta[name="title"]', 'name', 'title', fullTitle);
    upsertMeta('meta[name="description"]', 'name', 'description', descContent);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywordsContent);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robotsDirective);

    // Geo Meta Tags for local SEO ranking (Vijayanagar, Bengaluru)
    upsertMeta('meta[name="geo.region"]', 'name', 'geo.region', 'IN-KA');
    upsertMeta('meta[name="geo.placename"]', 'name', 'geo.placename', 'Vijayanagar, Bengaluru');
    upsertMeta('meta[name="geo.position"]', 'name', 'geo.position', '12.9719;77.5305');
    upsertMeta('meta[name="ICBM"]', 'name', 'ICBM', '12.9719, 77.5305');

    // Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Open Graph Meta Tags
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', descContent);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
    upsertMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', resolvedOgImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', fullTitle);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', COMPANY_CONFIG.name);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');

    // Twitter Card Meta Tags (updates existing index.html tags regardless of name/property attribute)
    upsertMeta('meta[property="twitter:card"], meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[property="twitter:url"], meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    upsertMeta('meta[property="twitter:title"], meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[property="twitter:description"], meta[name="twitter:description"]', 'name', 'twitter:description', descContent);
    upsertMeta('meta[property="twitter:image"], meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    upsertMeta('meta[property="twitter:image:alt"], meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', fullTitle);

    // Dynamic JSON-LD Structured Data (page schema + automatic BreadcrumbList for inner pages)
    const existingScript = document.getElementById('dynamic-page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (!noIndex) {
      const parsedSchema = serializedSchema
        ? (JSON.parse(serializedSchema) as Record<string, unknown> | Array<Record<string, unknown>>)
        : null;
      const breadcrumb = buildBreadcrumbSchema(currentPath, title);

      const graphItems: Array<Record<string, unknown>> = [];
      if (parsedSchema) {
        const items = Array.isArray(parsedSchema) ? parsedSchema : [parsedSchema];
        for (const item of items) {
          const { ['@context']: _ctx, ...rest } = item;
          graphItems.push(rest);
        }
      }
      if (breadcrumb) {
        graphItems.push(breadcrumb);
      }

      if (graphItems.length > 0) {
        const script = document.createElement('script');
        script.id = 'dynamic-page-schema';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(
          graphItems.length === 1
            ? { '@context': 'https://schema.org', ...graphItems[0] }
            : { '@context': 'https://schema.org', '@graph': graphItems }
        );
        document.head.appendChild(script);
      }
    }

    // Track page view only once per unique route + title transition
    const trackKey = `${currentPath}::${fullTitle}`;
    if (lastTrackedRef.current !== trackKey) {
      lastTrackedRef.current = trackKey;
      trackPageView(currentPath, fullTitle);
    }

    return () => {
      const scriptToRemove = document.getElementById('dynamic-page-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, path, keywords, ogType, ogImage, noIndex, serializedSchema]);

  return null;
};
