import React from 'react';
import { Navbar } from './Navbar';
import { SiteFooter } from './SiteFooter';
import '../notfound.css';

function navigateSpa(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
  e.preventDefault();
  history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function NotFoundPage() {
  return (
    <div className="notfound-page">
      <a className="skip-link" href="#notfound-main">
        Skip to content
      </a>
      <Navbar />
      <main id="notfound-main" className="notfound-main">
        <section className="notfound-shell" aria-labelledby="notfound-heading">
          <div className="notfound-code" aria-hidden="true">
            404
          </div>
          <div className="notfound-content">
            <p className="notfound-label">404 — PAGE NOT FOUND</p>
            <h1 id="notfound-heading" className="notfound-heading">
              Looks like this page
              <br />
              has gone offbeat.
            </h1>
            <p className="notfound-description">
              The page you&apos;re looking for may have moved, been removed, or never existed.
            </p>
            <div className="notfound-actions">
              <a
                className="notfound-cta"
                href="/"
                onClick={(e) => navigateSpa(e, '/')}
              >
                BACK TO HOME
              </a>
              <a
                className="notfound-secondary"
                href="/music"
                onClick={(e) => navigateSpa(e, '/music')}
              >
                Explore the Music →
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
