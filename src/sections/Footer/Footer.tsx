const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${18 + ((index * 29) % 58)}%`,
  delay: `${(index % 9) * -0.42}s`,
  duration: `${3.8 + (index % 5) * 0.8}s`,
  color: index % 4 === 0 ? 'violet' : index % 3 === 0 ? 'white' : 'cyan',
}));

export function Footer() {
  return (
    <footer className="tech-footer">
      <div className="tech-footer__grid" aria-hidden="true" />
      <div className="tech-footer__particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className={`tech-particle tech-particle--${particle.color}`}
            style={{ left: particle.left, top: particle.top, animationDelay: particle.delay, animationDuration: particle.duration }}
          />
        ))}
      </div>
      <div className="tech-footer__word" aria-hidden="true">GENIESYS</div>
      <div className="tech-footer__content">
        <div className="tech-footer__eyebrow"><span /> EL2 / INDUSTRIAL INTELLIGENCE <span /></div>
        <p>Connected engineering solutions for smarter, safer, and more efficient operations.</p>
        <div className="tech-footer__links">
          <a href="#top">Home</a><a href="#services">Services</a><a href="#case-studies">Projects</a><a href="#about">About</a>
          <a href="https://www.linkedin.com/company/elsquare-esquares-geniesys/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="EL2 Square on LinkedIn (opens in a new tab)">LinkedIn ↗</a>
        </div>
        <div className="tech-footer__contact">
          <a href="mailto:Info@el2labs.com">Info@el2labs.com</a>
          <a href="https://maps.google.com/?q=Cairo,Egypt">Cairo, Egypt</a>
          <a href="tel:+201091920102">+20 1091920102</a>
        </div>
        <div className="tech-footer__bottom"><span>© 2026 EL2 — All rights reserved</span><a href="#top">Privacy Policy</a></div>
      </div>
    </footer>
  );
}
