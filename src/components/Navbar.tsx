import { ThemeToggle } from './ThemeToggle';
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
      </div>
    </header>
  );
}
