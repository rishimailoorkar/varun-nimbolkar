import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { ContactCTA } from './ContactCTA';
import { SiteFooter } from './SiteFooter';
import { ArrowUpRight } from './Icons';
import { SELECTED_COLLABORATIONS, BRAND_COLLABORATIONS } from '../data/collabData';
import '../collab.css';

export function CollabPage() {
  useEffect(() => {
    document.title = 'Collaborations & Production Work — Varun Nimbolkar';
    window.scrollTo(0, 0);
  }, []);

  const col1Projects = [SELECTED_COLLABORATIONS[0], SELECTED_COLLABORATIONS[2]]; // Tienas (01), Amritha (03)
  const col2Projects = [SELECTED_COLLABORATIONS[1], SELECTED_COLLABORATIONS[3]]; // Thoda Sa (02), Maya (04)

  return (
    <div className="collab-page">
      <a className="skip-link" href="#collab-content">
        Skip to collaborations
      </a>

      {/* NAVBAR */}
      <Navbar />

      <main id="top">
        {/* SECTION A — HERO INTRODUCTION (matching Press Page style) */}
        <section className="collab-hero" aria-labelledby="collab-hero-heading">
          <div className="collab-hero-inner">
            <div className="collab-brand-kicker">
              <span className="collab-kicker-bar" aria-hidden="true" />
              <span className="collab-brand-label">Varun Nimbolkar</span>
            </div>
            <h1 id="collab-hero-heading" className="collab-hero-title">
              Collaborations &amp;<br />
              <em>Production Work</em>
            </h1>
            <p className="collab-hero-desc">
              A curated showcase of genre-crossing releases, artist features, and brand collaborations.
            </p>
          </div>
        </section>

        {/* SECTION B — COVERAGE BAR */}
        <section className="collab-coverage-bar" aria-label="Collaborations overview">
          <div className="collab-coverage-inner">
            <div className="collab-coverage-left">
              <span className="collab-coverage-dash" aria-hidden="true" />
              <span>Collaborations</span>
            </div>
            <div className="collab-coverage-right">
              <span>05 Selected Features</span>
            </div>
          </div>
        </section>

        {/* SECTION C — PERFORMANCE IMAGE */}
        <section className="collab-performance-image-section" aria-label="Performance photograph">
          <div className="collab-performance-image-wrap" data-parallax-layer data-parallax-speed="0.05" data-parallax-max="24">
            <img
              src="/images/collab/collab-performance.webp"
              alt="Varun Nimbolkar performing live with band ensemble under overhead neon waves"
              className="collab-performance-image"
              width="2400"
              height="1600"
              fetchPriority="high"
            />
          </div>
        </section>

        {/* CONTENT SECTIONS */}
        <div className="collab-container" id="collab-content">
          {/* SECTION 02 — SELECTED COLLABORATIONS */}
          <section className="collab-selected-section" aria-label="Selected collaborations list">
            <div className="collab-asymmetric-grid">
              {/* Column 1 */}
              <div className="collab-column">
                {col1Projects.map((project) => (
                  <article key={project.id} className="collab-card">
                    <div className="collab-card-artwork-wrap" data-parallax-layer data-parallax-speed="0.035" data-parallax-max="12">
                      <a
                        href={project.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="collab-artwork-link"
                        aria-label={`Listen to ${project.title} (opens in a new tab)`}
                      >
                        <img
                          src={project.artwork}
                          alt={project.artworkAlt}
                          className="collab-card-artwork"
                          width={592}
                          height={592}
                          loading="lazy"
                        />
                      </a>
                    </div>
                    <span className="collab-card-kicker">{project.projectNumber}</span>
                    <h2 className="collab-card-title">{project.title}</h2>
                    {project.artist && (
                      <p className="collab-card-subtitle">{project.artist}</p>
                    )}
                    {project.subtitle && (
                      <p className="collab-card-subtitle">{project.subtitle}</p>
                    )}
                    <p className="collab-card-desc">{project.description}</p>
                    <div className="collab-links-group">
                      <a
                        href={project.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="collab-link"
                      >
                        <span>{project.streamLabel}</span>
                        <ArrowUpRight width={14} height={14} aria-hidden="true" />
                      </a>
                      {project.secondaryUrl && (
                        <a
                          href={project.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="collab-link"
                        >
                          <span>{project.secondaryLabel}</span>
                          <ArrowUpRight width={14} height={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Column 2 (Offset) */}
              <div className="collab-column collab-column--offset">
                {col2Projects.map((project) => (
                  <article key={project.id} className="collab-card">
                    <div className="collab-card-artwork-wrap" data-parallax-layer data-parallax-speed="0.04" data-parallax-max="12">
                      <a
                        href={project.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="collab-artwork-link"
                        aria-label={`Listen to ${project.title} (opens in a new tab)`}
                      >
                        <img
                          src={project.artwork}
                          alt={project.artworkAlt}
                          className="collab-card-artwork"
                          width={592}
                          height={592}
                          loading="lazy"
                        />
                      </a>
                    </div>
                    <span className="collab-card-kicker">{project.projectNumber}</span>
                    <h2 className="collab-card-title">{project.title}</h2>
                    {project.artist && (
                      <p className="collab-card-subtitle">{project.artist}</p>
                    )}
                    {project.subtitle && (
                      <p className="collab-card-subtitle">{project.subtitle}</p>
                    )}
                    <p className="collab-card-desc">{project.description}</p>
                    <div className="collab-links-group">
                      <a
                        href={project.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="collab-link"
                      >
                        <span>{project.streamLabel}</span>
                        <ArrowUpRight width={14} height={14} aria-hidden="true" />
                      </a>
                      {project.secondaryUrl && (
                        <a
                          href={project.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="collab-link"
                        >
                          <span>{project.secondaryLabel}</span>
                          <ArrowUpRight width={14} height={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 03 — BRAND COLLABORATION FEATURE */}
          <section className="collab-brand-feature-section" aria-labelledby="brand-collab-heading">
            {BRAND_COLLABORATIONS.map((collab, idx) => (
              <div key={collab.id} style={idx > 0 ? { marginTop: 'clamp(56px, 7vw, 96px)' } : undefined}>
                <hr className="collab-section-divider" aria-hidden="true" />
                <span className="collab-kicker">{collab.category}</span>
                <div className="collab-featured-grid">
                  <a
                    href={collab.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="collab-artwork-link"
                    aria-label={`Explore ${collab.title} — ${collab.subtitle} on ${collab.brand} (opens in a new tab)`}
                  >
                    <img
                      src={collab.artwork}
                      alt={collab.artworkAlt}
                      className="collab-featured-artwork"
                      width={600}
                      height={600}
                      loading="lazy"
                    />
                  </a>

                  <div className="collab-featured-info">
                    <span className="collab-card-kicker">{collab.brand}</span>
                    <h2 id={idx === 0 ? "brand-collab-heading" : undefined} className="collab-featured-title">
                      {collab.title}
                    </h2>
                    <p className="collab-card-subtitle">{collab.subtitle}</p>
                    <p className="collab-featured-desc">{collab.description}</p>
                    <a
                      href={collab.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="collab-link"
                    >
                      <span>{collab.primaryLabel}</span>
                      <ArrowUpRight width={14} height={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>

      {/* CTA SECTION */}
      <ContactCTA light />

      {/* FOOTER */}
      <SiteFooter />
    </div>
  );
}
