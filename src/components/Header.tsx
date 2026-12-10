import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Úvod', end: true },
  { href: '/pravidla', label: 'Pravidlá' },
  { href: '/historia', label: 'História' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner container">
        <NavLink to="/" aria-label="Družina roka – úvodná stránka" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-icon"><Compass size={24} strokeWidth={2.2} /></span>
          <span className="brand-copy"><strong>DRUŽINA ROKA</strong><small>SKAUTSKÁ SÚŤAŽ</small></span>
        </NavLink>
        <button type="button" className="mobile-toggle" aria-label={open ? 'Zavrieť menu' : 'Otvoriť menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={24}/> : <Menu size={24}/>}
        </button>
        <nav id="main-navigation" className={open ? 'main-nav open' : 'main-nav'} aria-label="Hlavná navigácia">
          {links.map((l) => (
            <NavLink key={l.href} to={l.href} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{l.label}</NavLink>
          ))}
          <a href="#prihlasenie" className="nav-link" onClick={() => setOpen(false)}>Prihlásenie</a>
          <NavLink to="/registracia" className="nav-cta" onClick={() => setOpen(false)}>
            Registrácia <ArrowUpRight size={16} aria-hidden="true"/>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
