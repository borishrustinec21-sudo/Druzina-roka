import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LockKeyhole, Menu, X } from 'lucide-react';
import { navigation, site } from '../content/site';
import { useModalDialog } from '../hooks/useModalDialog';

type Props = { onLogin: () => void };

function Brand({ onClick }: { onClick?: () => void }) {
  return <Link to="/" viewTransition className="brand" aria-label={`${site.brand} – úvodná stránka`} onClick={onClick}>
    <img src="/slsk-lilia.svg" alt="" width="28" height="27" />
    <span className="brand-name">{site.brand}</span>
  </Link>;
}

function MobileMenu({ open, onClose, onLogin }: { open: boolean; onClose: () => void; onLogin: () => void }) {
  const ref = useModalDialog(open);
  return <dialog ref={ref} id="mobile-menu" className="mobile-menu" aria-label="Menu" onClose={onClose}>
    <div className="mobile-menu-inner topo">
      <div className="mobile-menu-top">
        <Brand onClick={onClose} />
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Zavrieť menu"><X size={24} /></button>
      </div>
      <nav aria-label="Hlavná navigácia">
        <ol className="mobile-nav">
          {navigation.map((item, i) => <li key={item.to}>
            <NavLink to={item.to} end={item.to === '/'} viewTransition onClick={onClose}>
              <span className="mobile-nav-num">{String(i + 1).padStart(2, '0')}</span>{item.label}
            </NavLink>
          </li>)}
        </ol>
      </nav>
      <div className="mobile-menu-actions">
        <Link to="/registracia" viewTransition className="btn btn-primary btn-block" onClick={onClose}>Registrácia družiny</Link>
        <button type="button" className="btn btn-ghost btn-block" onClick={onLogin}><LockKeyhole size={18} aria-hidden="true" />Prihlásenie</button>
      </div>
    </div>
  </dialog>;
}

export default function Header({ onLogin }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  return <header className="site-header" data-scrolled={scrolled ? '' : undefined}>
    <div className="wrap header-bar">
      <Brand />
      <nav className="main-nav" aria-label="Hlavná navigácia">
        <ul>
          {navigation.map(item => <li key={item.to}>
            <NavLink to={item.to} end={item.to === '/'} viewTransition className="nav-link">{item.label}</NavLink>
          </li>)}
        </ul>
      </nav>
      <div className="header-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onLogin}><LockKeyhole size={16} aria-hidden="true" />Prihlásenie</button>
        <Link to="/registracia" viewTransition className="btn btn-primary btn-sm">Registrácia</Link>
      </div>
      <button type="button" className="icon-btn menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}>
        <Menu size={24} aria-hidden="true" /><span className="sr-only">Otvoriť menu</span>
      </button>
    </div>
    <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onLogin={() => { setMenuOpen(false); onLogin(); }} />
  </header>;
}
