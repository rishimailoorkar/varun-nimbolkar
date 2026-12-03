import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/tinos/400.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import './styles.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeSections } from './components/HomeSections';
import { SiteFooter } from './components/SiteFooter';
import { ContactCTA } from './components/ContactCTA';
import { PagePreloader } from './components/PagePreloader';
import { applyRouteSeo, NOT_FOUND_SEO, ROUTE_SEO_MAP } from './seo';
import { trackPageView } from './utils/analytics';

const GalleryPage = lazy(() => import('./components/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const MusicPage = lazy(() => import('./components/MusicPage').then((m) => ({ default: m.MusicPage })));
const PressPage = lazy(() => import('./components/PressPage').then((m) => ({ default: m.PressPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then((m) => ({ default: m.AboutPage })));
const CollabPage = lazy(() => import('./components/CollabPage').then((m) => ({ default: m.CollabPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const inverted = location.pathname.startsWith("/color");
document.documentElement.classList.toggle("color-home", inverted);

function isCollabRoute(pathname: string, hash: string): boolean {
  const p = pathname.toLowerCase();
  const h = hash.toLowerCase();
  return (
    p === '/collaborations' ||
    p.startsWith('/collaborations/') ||
    p === '/collab' ||
    p.startsWith('/collab/') ||
    p === '/collaborations-and-production-work' ||
    p.startsWith('/collaborations-and-production-work/') ||
    h === '#collaborations' ||
    h === '#collab'
  );
}

function isAboutRoute(pathname: string, hash: string): boolean {
  const p = pathname.toLowerCase();
  const h = hash.toLowerCase();
  return (
    p === '/about' ||
    p.startsWith('/about/') ||
    p === '/aboutpage' ||
    p.startsWith('/aboutpage/') ||
    h === '#about-page'
  );
}

function isPressRoute(pathname: string, hash: string): boolean {
  const p = pathname.toLowerCase();
  const h = hash.toLowerCase();
  return (
    p.startsWith('/press') ||
    p.startsWith('/presspage') ||
    p.startsWith('/press-release') ||
    p.startsWith('/press-and-media') ||
    h === '#press' ||
    h === '#presspage'
  );
}

function isHomeRoute(pathname: string): boolean {
  const p = pathname.toLowerCase();
  return p === '/' || p === '/index.html' || p === '/color' || p === '/color/';
}

function resolvePrimaryRoute(pathname: string, hash: string): string {
  if (isCollabRoute(pathname, hash)) return '/collab';
  if (isAboutRoute(pathname, hash)) return '/about';
  if (pathname.startsWith('/gallery')) return '/gallery';
  if (pathname.startsWith('/contact') || pathname.startsWith('/book')) return '/contact';
  if (pathname.startsWith('/newmusicplayer') || pathname.startsWith('/music')) return '/music';
  if (isPressRoute(pathname, hash)) return '/press';
  if (isHomeRoute(pathname)) return '/';
  return '/404';
}

function App() {
  const [path, setPath] = useState(location.pathname);
  const [hash, setHash] = useState(location.hash);

  useEffect(() => {
    const handlePop = () => {
      setPath(location.pathname);
      setHash(location.hash);
    };
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);
    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  const primaryRoute = resolvePrimaryRoute(path, hash);

  useEffect(() => {
    applyRouteSeo(primaryRoute);
    const title =
      primaryRoute === '/404'
        ? NOT_FOUND_SEO.title
        : (ROUTE_SEO_MAP[primaryRoute] || ROUTE_SEO_MAP['/']).title;
    trackPageView(primaryRoute === '/404' ? path : primaryRoute, title);
  }, [primaryRoute, path]);

  if (isCollabRoute(path, hash)) return <PagePreloader key="collab"><Suspense fallback={null}><CollabPage/></Suspense></PagePreloader>;
  if (isAboutRoute(path, hash)) return <PagePreloader key="about"><Suspense fallback={null}><AboutPage/></Suspense></PagePreloader>;
  if (path.startsWith("/gallery")) return <PagePreloader key="gallery"><Suspense fallback={null}><GalleryPage/></Suspense></PagePreloader>;
  if (path.startsWith("/contact") || path.startsWith("/book")) return <PagePreloader key="contact"><Suspense fallback={null}><ContactPage/></Suspense></PagePreloader>;
  if (path.startsWith("/newmusicplayer")) return <PagePreloader key="newmusicplayer" music><Suspense fallback={null}><MusicPage recordIsland/></Suspense></PagePreloader>;
  if (isPressRoute(path, hash)) return <PagePreloader key="press"><Suspense fallback={null}><PressPage/></Suspense></PagePreloader>;
  if (path.startsWith("/music")) return <PagePreloader key="music" music><Suspense fallback={null}><MusicPage/></Suspense></PagePreloader>;
  if (isHomeRoute(path)) {
    return <PagePreloader key={path}><a className="skip-link" href="#about">Skip to content</a><Navbar/><main id="top"><HeroSection inverted={inverted}/>
      <HomeSections/>
      <ContactCTA/>
    </main><SiteFooter/></PagePreloader>;
  }
  return <Suspense fallback={null}><NotFoundPage/></Suspense>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
