import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Mail } from 'lucide-react';
import { navigation, site } from '../content/site';
import EmailText from './EmailText';

type Props = { onLogin: () => void };

export default function Footer({ onLogin }: Props) {
  return <footer className="site-footer">
    <div className="wrap footer-grid">
      <div className="footer-brand">
        <img className="footer-mark" src={site.images.editionLogo} alt={`${site.brand} ${site.edition}`} width="964" height="380" loading="lazy" />
        <p>Celoslovenská súťaž skautských družín.</p>
      </div>
      <nav className="footer-col" aria-label="Stránky">
        <p className="footer-label">Stránky</p>
        <ul>
          {navigation.map(item => <li key={item.to}><Link to={item.to} viewTransition className="footer-link">{item.label}</Link></li>)}
          <li><Link to="/registracia" viewTransition className="footer-link">Registrácia</Link></li>
          <li><button type="button" className="footer-link" onClick={onLogin}>Prihlásenie</button></li>
        </ul>
      </nav>
      <div className="footer-col footer-contact">
        <p className="footer-label">Kontakt</p>
        <ul>
          <li><a className="footer-link" href={`mailto:${site.email}`}><Mail size={16} aria-hidden="true" /><EmailText email={site.email} /></a></li>
          <li><a className="footer-link" href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true" />Instagram<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">(otvorí sa v novom okne)</span></a></li>
          <li><a className="footer-link" href={site.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={16} aria-hidden="true" />Facebook<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">(otvorí sa v novom okne)</span></a></li>
        </ul>
      </div>
      <div className="footer-col footer-org">
        <p className="footer-label">Súťaž organizuje</p>
        <img src={site.images.skautingLogo} alt={site.organizer} width="136" height="116" loading="lazy" />
      </div>
    </div>
    <div className="wrap footer-bottom">
      <span>© {new Date().getFullYear()} {site.brand} · {site.organizer}</span>
      <a href="#obsah" className="footer-link">Späť hore</a>
    </div>
  </footer>;
}
