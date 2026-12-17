import { useState } from 'react';
import type { FormEvent } from 'react';

function ContactIcon({ type }: { type: 'mail' | 'map' | 'phone' }) {
  if (type === 'mail') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m5 7 7 5 7-5" /></svg>;
  }

  if (type === 'map') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z" /><path d="M9 4v14M15 6v14" /></svg>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 11.5a7 7 0 0 1 10.4 0" /><path d="M4.5 11.5v4a2 2 0 0 0 2 2h1.2v-6H6.5a2 2 0 0 0-2 2ZM19.5 11.5v4a2 2 0 0 1-2 2h-1.2v-6h1.2a2 2 0 0 1 2 2Z" /><path d="M16.3 19.5h-3" /></svg>;
}

export function Connect() {
  const [sent, setSent] = useState(false);
  const [mapMode, setMapMode] = useState<'map' | 'satellite' | 'hybrid'>('map');
  const googleMapType = mapMode === 'map' ? 'm' : mapMode === 'satellite' ? 'k' : 'h';
  const mapUrl = `https://maps.google.com/maps?q=30.051062,31.3498183&ll=30.051062,31.3498183&z=17&t=${googleMapType}&maptype=${mapMode}&hl=en&output=embed&mode=${mapMode}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="connect-section" id="contact" aria-labelledby="connect-title">
      <div className="connect-section__inner">
        <div className="connect-heading">
          <span className="connect-heading__eyebrow"><i /> LET’S CONNECT</span>
          <h2 id="connect-title">Let’s Engineer What’s Next.</h2>
          <p>
            Have a product, system, or industrial challenge in mind? Tell us what you’re building,
            and our engineering team will help you find the right path from concept to deployment.
          </p>
          <div className="connect-contact-pills" aria-label="EL2 contact details">
            <a href="mailto:Info@el2labs.com"><span className="connect-contact-pills__icon"><ContactIcon type="mail" /></span> Info@el2labs.com</a>
            <a href="https://www.google.com/maps/place/L%27avvento+Egypt/@30.0511236,31.3495831,116m/data=!3m1!1e3!4m6!3m5!1s0x145840c6e13aaaab:0xedd6c1498c9bb0a5!8m2!3d30.051062!4d31.3498183!16s%2Fg%2F11j4svw0ng" target="_blank" rel="noreferrer"><span className="connect-contact-pills__icon"><ContactIcon type="map" /></span> Cairo, Egypt</a>
            <a href="tel:+201091920102"><span className="connect-contact-pills__icon"><ContactIcon type="phone" /></span> +20 1091920102</a>
            <a href="https://www.linkedin.com/company/elsquare-esquares-geniesys/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="Follow EL2 Square on LinkedIn (opens in a new tab)"><span className="connect-contact-pills__icon" aria-hidden="true">in</span> Follow us on LinkedIn ↗</a>
          </div>
        </div>

        <div className="connect-layout">
          <div className={`connect-map connect-map--${mapMode}`} aria-label="EL2 Labs location in Cairo">
            <iframe key={mapUrl} className="connect-map__iframe" title="EL2 Labs location" src={mapUrl} loading="lazy" />
            <div className="connect-map__caption">Engineering from Cairo to everywhere.</div>
            <div className="connect-map__controls" role="group" aria-label="Map display mode">
              {(['map', 'satellite', 'hybrid'] as const).map((mode) => (
                <button key={mode} className={mapMode === mode ? 'is-active' : ''} type="button" onClick={() => setMapMode(mode)}>
                  {mode === 'map' ? 'Map' : mode === 'satellite' ? 'Satellite' : 'Hybrid'}
                </button>
              ))}
            </div>
          </div>

          <form className="connect-form" onSubmit={handleSubmit}>
            <label>
              <span>Your full name</span>
              <span className="connect-input"><b>♙</b><input required name="name" placeholder="Enter your full name" /></span>
            </label>
            <label>
              <span>Business</span>
              <span className="connect-input"><b>✉</b><input required type="email" name="email" placeholder="Type your business email..." /></span>
            </label>
            <label>
              <span>Details</span>
              <textarea required name="details" placeholder="Type your message..." />
            </label>
            <p className="connect-form__note">I’d like to receive updates and insights from EL2 Labs.</p>
            <button type="submit">{sent ? 'Request received' : 'Send your request'}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
