import { SOCIAL_LINKS } from '../config';
import { ArrowUpRight } from './Icons';

export function ContactCTA({ light = false, hideSocials = false }: { light?: boolean; hideSocials?: boolean }) {
  return (
    <section id="contact" className={`contact-cta-section${light ? ' contact-cta-section--light' : ''}`} aria-labelledby="contact-cta-title">
      <div className="contact-cta-panel">
        <div className="contact-cta-right">
          <div className="contact-cta-top">
            <h2 id="contact-cta-title" className="contact-cta-headline">
              Its Time To Make<br />
              <em>Some Noise.</em>
            </h2>
            <a href="/contact" className="contact-cta-book">
              BOOK VARUN <ArrowUpRight width={17} height={17} aria-hidden="true" />
            </a>
          </div>
          {!hideSocials && (
            <nav className="contact-cta-socials" aria-label="Connect with Varun">
              {SOCIAL_LINKS.map(({ name, image, href }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} — opens in a new tab`}>
                  <img src={image} width="38" height="38" alt="" />
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
