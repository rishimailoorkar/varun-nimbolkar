export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  image: string;
}

export const SITE_NAME = 'Varun Nimbolkar';

/**
 * Configurable base URL (defaults to the current Vercel deployment until the
 * final custom domain is confirmed by the site owner).
 */
export const SITE_URL = (
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ||
  'https://varunnimbolkar.com'
).replace(/\/+$/, '');

export const PRIMARY_SEO_ROUTES: RouteSeo[] = [
  {
    path: '/',
    title: 'Varun Nimbolkar | Composer, Producer & Sitar Player',
    description:
      'Varun Nimbolkar is an Indian composer, producer and sitar player blending Hindustani classical traditions with contemporary and electronic sounds.',
    image: '/images/stage-mono.webp',
  },
  {
    path: '/about',
    title: 'About — Varun Nimbolkar',
    description:
      'Biography, live tours, and stage highlights of Varun Nimbolkar — Indian composer, producer and sitar player behind The Sitara Devi Project.',
    image: '/images/about/hero-stage.webp',
  },
  {
    path: '/music',
    title: 'Music — Varun Nimbolkar',
    description:
      'Listen to Varun Nimbolkar’s original releases, ragas, and genre-defying electronic compositions in The Listening Room.',
    image: '/images/CTA-Background.webp',
  },
  {
    path: '/gallery',
    title: 'Gallery — Varun Nimbolkar',
    description:
      'Through the lens: curated live concert photography, studio sessions, and performance moments with Varun Nimbolkar.',
    image: '/images/gallery/3ec210184a95b774-1440.webp',
  },
  {
    path: '/collab',
    title: 'Collaborations & Production Work — Varun Nimbolkar',
    description:
      'Selected cross-genre collaborations, production features, and brand partnerships by Varun Nimbolkar.',
    image: '/images/collab/collab-performance.webp',
  },
  {
    path: '/press',
    title: 'Press Release — Varun Nimbolkar',
    description:
      'Editorial features, music reviews, and press coverage of Varun Nimbolkar from Rolling Stone India, Mid-Day, Homegrown, and more.',
    image: '/images/DSC00337.webp',
  },
  {
    path: '/contact',
    title: 'Book Varun — Varun Nimbolkar',
    description:
      'Book Varun Nimbolkar for concerts, festivals, curated listening rooms, collaborations, and live electronic sitar performances.',
    image: '/images/contact-varun.jpg',
  },
];

export const ROUTE_SEO_MAP: Record<string, RouteSeo> = Object.fromEntries(
  PRIMARY_SEO_ROUTES.map((route) => [route.path, route])
);

export const NOT_FOUND_SEO: RouteSeo = {
  path: '/404',
  title: '404 — Page Not Found | Varun Nimbolkar',
  description:
    "The page you're looking for could not be found. Explore Varun Nimbolkar's music, collaborations and work.",
  image: '/images/stage-mono.webp',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyRouteSeo(routePath: string): void {
  const isNotFound = routePath === '/404';
  const meta = isNotFound ? NOT_FOUND_SEO : ROUTE_SEO_MAP[routePath] || ROUTE_SEO_MAP['/'];
  const fullUrl = isNotFound ? window.location.href : `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const fullImage = `${SITE_URL}${meta.image}`;

  document.title = meta.title;
  upsertCanonical(fullUrl);
  upsertMeta('name', 'description', meta.description);

  if (isNotFound) {
    upsertMeta('name', 'robots', 'noindex, follow');
  } else {
    removeMeta('name', 'robots');
  }

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('property', 'og:image', fullImage);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', fullImage);
}
