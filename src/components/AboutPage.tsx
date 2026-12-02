import { useEffect, useRef } from 'react';
import { Navbar } from './Navbar';
import { ContactCTA } from './ContactCTA';
import { SiteFooter } from './SiteFooter';
import '../about.css';

const SOCIALS = [
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/3dmI9UkzIOZZeHcdLJfXZs',
    icon: '/images/spotify.svg',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/varun_nimbolkar/',
    icon: '/images/instagram.svg',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@varunnimbolkar',
    icon: '/images/youtube.svg',
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com/in/artist/varun-nimbolkar/1566186954',
    icon: '/images/apple-music.svg',
  },
];

interface TourHighlight {
  id: string;
  order: string;
  eventName: string;
  venue?: string;
  location: string;
  date?: string;
  description: string;
  image: string;
  imageAlt: string;
}

const TOUR_HIGHLIGHTS: TourHighlight[] = [
  {
    id: 'nehru-centre',
    order: '01',
    eventName: 'The Nehru Centre',
    venue: 'Cultural Wing of the High Commission of India',
    location: 'London, United Kingdom',
    date: '2026',
    description:
      'A 90-minute headline solo performance exploring Indian classical ragas in dialogue with contemporary ambient looping, guitar pedals, and original electronica.',
    image: '/images/about/tours/01-nehru-centre.webp',
    imageAlt: 'Varun Nimbolkar performing solo headline sitar recital at The Nehru Centre London',
  },
  {
    id: 'happy-place',
    order: '02',
    eventName: 'Happy Place Festival',
    venue: 'Festival Main Stage',
    location: 'London, United Kingdom',
    date: '2026',
    description:
      'A vibrant open-air festival performance bringing expressive sitar textures and dynamic electronic grooves to diverse UK audiences.',
    image: '/images/about/tours/02-happy-place.webp',
    imageAlt: 'Varun Nimbolkar live performance with sitar at Happy Place Festival',
  },
  {
    id: 'mind-body-spirit',
    order: '03',
    eventName: 'Mind Body Spirit Festival',
    venue: 'Olympia London',
    location: 'London, United Kingdom',
    date: '2026',
    description:
      'An immersive solo set weaving transcendent classical ragas with lush ambient soundscapes, curated for deep listening and meditative movement.',
    image: '/images/about/tours/03-mind-body-spirit.webp',
    imageAlt: 'Varun Nimbolkar performing meditative sitar set at Mind Body Spirit Festival',
  },
  {
    id: 'world-yoga-festival',
    order: '04',
    eventName: 'World Yoga Festival',
    venue: 'Festival Stage',
    location: 'United Kingdom',
    date: '2026',
    description:
      'A contemplative live experience integrating deep classical discipline with harmonic ambient soundscapes against tranquil open festival grounds.',
    image: '/images/about/tours/04-world-yoga-festival.webp',
    imageAlt: 'Varun Nimbolkar performing sitar at World Yoga Festival UK',
  },
  {
    id: 'magnetic-music',
    order: '05',
    eventName: 'Magnetic Music at ZLB',
    venue: 'ZLB, The Leela Palace',
    location: 'Bengaluru, India',
    date: '2025',
    description:
      'Featured on the curated series lineup alongside Indian Ocean and Rajasthani Roots, delivering an electric, intimate ensemble performance.',
    image: '/images/about/tours/05-magnetic-music.webp',
    imageAlt: 'Varun Nimbolkar ensemble live at Magnetic Music at ZLB, The Leela Palace Bengaluru',
  },
  {
    id: 'india-touring',
    order: '06',
    eventName: 'India Touring Highlights',
    venue: 'Concert Halls & Curated Listening Rooms',
    location: 'Bengaluru · Mumbai · Goa · Pune',
    date: '2025',
    description:
      'Extensive national touring across six cities, presenting both intimate Solo Sets with live looping and high-energy ensemble shows with The Sitara Devi Project.',
    image: '/images/about/tours/06-india-tour.webp',
    imageAlt: 'Audience and stage during Varun Nimbolkar live performance in India',
  },
];

export function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'About — Varun Nimbolkar';
    window.scrollTo(0, 0);
  }, []);

  // Parallax animation for the Hero stage photo
  useEffect(() => {
    const stage = heroRef.current;
    if (!stage) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      const shift = (progress - 0.5) * 40;
      stage.style.setProperty('--hero-shift', `${shift.toFixed(1)}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    // Subtle scroll reveal for Tours & Stages items
    const tourItems = document.querySelectorAll('.about-tour-item');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    tourItems.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      stage.style.removeProperty('--hero-shift');
    };
  }, []);

  return (
    <div className="about-page">
      <a className="skip-link" href="#biography">
        Skip to biography
      </a>

      {/* 1. NAVBAR */}
      <Navbar />

      <main id="top">
        {/* 2. HERO WITH PHOTO AND PARALLAX ANIMATION */}
        <section className="about-hero" aria-label="Varun Nimbolkar performing live on stage">
          <div className="about-hero-stage" ref={heroRef}>
            <img
              src="/images/about/hero-stage.webp"
              alt="Varun Nimbolkar performing live sitar on stage under spotlighting"
              className="about-hero-img"
              width={1024}
              height={683}
              fetchPriority="high"
            />
          </div>
        </section>

        {/* 2B. BIOGRAPHY SECTION */}
        <section className="about-bio" id="biography" aria-labelledby="about-bio-heading">
          <div className="about-bio-inner">
            <div className="about-bio-media" data-parallax-layer data-parallax-speed="0.038" data-parallax-max="16">
              <img
                src="/images/about/bio-varun-red.webp"
                alt="Varun Nimbolkar performing sitar under red stage lighting"
                className="about-bio-photo"
                width={1200}
                height={1500}
              />
            </div>

            <div className="about-bio-copy">
              <div>
                <h1 id="about-bio-heading" className="about-bio-title">
                  Biography
                </h1>

                <p className="about-bio-text">
                  Varun Nimbolkar is an Indian composer, producer and sitar player who left behind a 12-year career as a Chartered Accountant to pursue a musical world without borders.
                </p>

                <p className="about-bio-text">
                  With over 15 years of Hindustani classical training under maestros Ustad Usman Khan and Pt. Kushal Das, Varun brings a contemporary perspective to the sitar. Through his solo electronic project <em>The Sitara Devi Project</em> and live ensemble <em>The Sitara Devi &amp; Her Bois</em>, he blends traditional raagas with ambient textures, electronic beats, drum 'n' bass, blues, folk and rock.
                </p>

                <p className="about-bio-text">
                  From performing across India to touring the UK and Europe, including festivals such as World Yoga Festival and Mind Body Spirit, his music creates cinematic, genre-defying experiences rooted in tradition yet driven by experimentation.
                </p>

                <p className="about-bio-text">
                  An original storyteller at heart, Varun approaches every composition with analytical precision and artistic rebellion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. LISTEN & CONNECT */}
        <section className="about-connect" id="listen-and-connect" aria-labelledby="about-connect-heading">
          <div className="about-connect-inner">
            <h2 id="about-connect-heading" className="about-connect-title">
              Listen &amp; Connect
            </h2>
            <p className="about-connect-subtitle">
              Explore Varun's music and follow his journey.
            </p>

            <nav className="about-connect-socials" aria-label="Social and streaming platforms">
              {SOCIALS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-connect-link"
                  aria-label={`${soc.name} (opens in a new tab)`}
                >
                  <img src={soc.icon} alt="" width={49} height={49} />
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* 4. TOURS & STAGES — EDITORIAL ALTERNATING REDESIGN */}
        <section className="about-tours" id="tours" aria-labelledby="about-tours-heading">
          <div className="about-tours-inner">
            <div className="about-tours-header">
              <h2 id="about-tours-heading" className="about-tours-title">
                Tours &amp; Stages
              </h2>
              <p className="about-tours-desc">
                Varun combines acoustic and electric sitar with live electronic production, looping, and ambient
                grooves for immersive live concert experiences across the UK and India.
              </p>
              <div className="about-tours-coverage" aria-label="Tours and stages overview">
                <div className="about-tours-coverage-left">
                  <span className="about-tours-coverage-dash" aria-hidden="true" />
                  <span>TOURS &amp; STAGES</span>
                </div>
                <div className="about-tours-coverage-right">
                  <span>{String(TOUR_HIGHLIGHTS.length).padStart(2, '0')} FEATURES</span>
                </div>
              </div>
            </div>

            <div className="about-tours-list">
              {TOUR_HIGHLIGHTS.map((item, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <article
                    key={item.id}
                    className={`about-tour-item ${isReversed ? 'about-tour-item--reversed' : ''}`}
                    aria-labelledby={`tour-heading-${item.id}`}
                  >
                    <div className="about-tour-media" data-parallax-layer data-parallax-speed={idx % 2 ? '0.03' : '0.045'} data-parallax-max="14">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        width={1200}
                        height={800}
                        loading="lazy"
                      />
                    </div>
                    <div className="about-tour-content">
                      <div className="about-tour-meta-row">
                        <span className="about-tour-num">{item.order}</span>
                        {item.date && <span className="about-tour-date">{item.date}</span>}
                      </div>
                      <h3 id={`tour-heading-${item.id}`} className="about-tour-item-title">
                        {item.eventName}
                      </h3>
                      {item.venue && <p className="about-tour-venue">{item.venue}</p>}
                      <p className="about-tour-location">{item.location}</p>
                      <p className="about-tour-item-desc">{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. CONTACT CTA */}
        <ContactCTA light />
      </main>

      {/* 6. SITE FOOTER */}
      <SiteFooter />
    </div>
  );
}
