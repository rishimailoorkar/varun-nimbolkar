import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/tinos/400.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import './styles.css';
import { GalleryPage } from './components/GalleryPage';
import { MusicPage } from './components/MusicPage';
import { PressPage } from './components/PressPage';
import { AboutPage } from './components/AboutPage';
import { CollabPage } from './components/CollabPage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeSections } from './components/HomeSections';
import { SiteFooter } from './components/SiteFooter';
import { ContactPage } from './components/ContactPage';
import { ContactCTA } from './components/ContactCTA';
import { PagePreloader } from './components/PagePreloader';
import { applyRouteSeo } from './seo';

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

function resolvePrimaryRoute(pathname: string, hash: string): string {
  if (isCollabRoute(pathname, hash)) return '/collab';
  if (isAboutRoute(pathname, hash)) return '/about';
  if (pathname.startsWith('/gallery')) return '/gallery';
  if (pathname.startsWith('/contact') || pathname.startsWith('/book')) return '/contact';
  if (pathname.startsWith('/newmusicplayer') || pathname.startsWith('/music')) return '/music';
  if (isPressRoute(pathname, hash)) return '/press';
  return '/';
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
  }, [primaryRoute]);

  if (isCollabRoute(path, hash)) return <PagePreloader key="collab"><CollabPage/></PagePreloader>;
  if (isAboutRoute(path, hash)) return <PagePreloader key="about"><AboutPage/></PagePreloader>;
  if (path.startsWith("/gallery")) return <PagePreloader key="gallery"><GalleryPage/></PagePreloader>;
  if (path.startsWith("/contact") || path.startsWith("/book")) return <PagePreloader key="contact"><ContactPage/></PagePreloader>;
  if (path.startsWith("/newmusicplayer")) return <PagePreloader key="newmusicplayer" music><MusicPage recordIsland/></PagePreloader>;
  if (isPressRoute(path, hash)) return <PagePreloader key="press"><PressPage/></PagePreloader>;
  if (path.startsWith("/music")) return <PagePreloader key="music" music><MusicPage/></PagePreloader>;
  return <PagePreloader key={path}><a className="skip-link" href="#about">Skip to content</a><Navbar/><main id="top"><HeroSection inverted={inverted}/>
    <HomeSections/>
    <ContactCTA/>
  </main><SiteFooter/></PagePreloader>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
