import { ThemeToggle } from './ThemeToggle';
import { useEffect, useState } from 'react';
import type { ThemeMode } from '../theme/useTheme';
import logoDark from '../assets/elsquare-logo-dark.png';
import logoLight from '../assets/elsquare-logo-light.png';

type NavbarProps = { theme: ThemeMode; onToggleTheme: () => void };

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Projects', href: '#projects' },
  { label: 'About us', href: '#about' },
  { label: 'Team', href: '#team' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="EL2 Square home">
        <span className="brand__logo" aria-hidden="true">
          <img className="brand__logo-image brand__logo-image--light" src={logoLight} alt="" />
          <img className="brand__logo-image brand__logo-image--dark" src={logoDark} alt="" />
        </span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="site-header__actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <a className="header-cta" href="#contact">Contact us</a>
        <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span />
          <span />
        </button>
      </div>
      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
        </nav>
        <a className="mobile-menu__cta" href="#contact" onClick={closeMenu}>Contact us <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
