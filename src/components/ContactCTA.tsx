import { SOCIAL_LINKS } from '../config';
import { ArrowUpRight } from './Icons';

export function ContactCTA({ light = false, hideSocials = false }: { light?: boolean; hideSocials?: boolean }) {
  return <section id="contact" className={`contact-cta-section${light ? ' contact-cta-section--light' : ''}`} aria-labelledby="contact-cta-title">
    <div className="contact-cta-panel">
      <div className="contact-cta-intro">
        <h2 id="contact-cta-title">It's Time To Make<br/><em>Some Noise.</em></h2>
        <a className="contact-cta-book" href="/contact">BOOK VARUN <ArrowUpRight width={22} height={22} aria-hidden="true" /></a>
        {!hideSocials && <nav className="contact-cta-socials" aria-label="Connect with Varun">{SOCIAL_LINKS.map(({ name, image, href }) =>
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} — opens in a new tab`}><img src={image} width="49" height="49" alt="" /></a>
        )}</nav>}
      </div>
    </div>
  </section>;
}
