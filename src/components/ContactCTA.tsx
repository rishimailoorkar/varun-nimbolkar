import { useEffect, useRef } from 'react';
import { SOCIAL_LINKS } from '../config';
import { ArrowUpRight } from './Icons';
import { trackBookingCtaClick, trackSocialClick, trackStreamingClick } from '../utils/analytics';

export function ContactCTA({ light = false, hideSocials = false }: { light?: boolean; hideSocials?: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (media.matches) return;
      const bounds = panel.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
      panel.style.setProperty('--cta-shift', `${((0.5 - progress) * 16).toFixed(1)}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onMotionChange = () => {
      panel.style.removeProperty('--cta-shift');
      if (!media.matches) schedule();
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', onMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      panel.style.removeProperty('--cta-shift');
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <section id="contact" className={`contact-cta-section${light ? ' contact-cta-section--light' : ''}`} aria-labelledby="contact-cta-title">
    <div className="contact-cta-panel" ref={panelRef}>
      <div className="contact-cta-intro">
        <h2 id="contact-cta-title">It's Time To Make<br/><em>Some Noise.</em></h2>
        <a className="contact-cta-book" href="/contact" onClick={() => trackBookingCtaClick('contact_cta')}>BOOK VARUN <ArrowUpRight width={22} height={22} aria-hidden="true" /></a>
        {!hideSocials && <nav className="contact-cta-socials" aria-label="Connect with Varun">{SOCIAL_LINKS.map(({ name, image, href }) =>
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} — opens in a new tab`} onClick={() => (name === 'Instagram' ? trackSocialClick(name, href, 'contact_cta') : trackStreamingClick(name, href, 'contact_cta'))}><img src={image} width="49" height="49" alt="" /></a>
        )}</nav>}
      </div>
    </div>
  </section>;
}
