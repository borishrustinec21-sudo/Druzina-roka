import { ArrowUpRight, Compass, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';

export default function Footer() {
  return <footer className="site-footer" style={{ backgroundImage: `linear-gradient(90deg, #102935ee, #102935eb), url("${site.images.footer}")` }}>
    <div className="container footer-main">
      <div className="footer-brand">
        <span className="brand-icon footer-brand-icon"><Compass size={25}/></span>
        <strong>DRUŽINA ROKA</strong>
        <p>Dobrodružstvo je lepšie, keď ho zažijete spolu.</p>
      </div>
      <div className="footer-links"><span className="footer-label">OBJAVUJTE</span><Link to="/">Úvod</Link><Link to="/pravidla">Pravidlá</Link><Link to="/historia">História</Link><Link to="/kontakt">Kontakt</Link></div>
      <div className="footer-links"><span className="footer-label">SPOJME SA</span><a href={`mailto:${site.email}`}><Mail size={15}/>{site.email}</a><a href={site.instagram} rel="noopener noreferrer" target="_blank"><Instagram size={15}/>Instagram <ArrowUpRight size={13}/></a></div>
      <div className="footer-partner"><span className="footer-label">SÚŤAŽ SLOVENSKÉHO SKAUTINGU</span><img src={site.images.skautingLogo} alt="Slovenský skauting" loading="lazy" /><img className="edition-mark" src={site.images.editionLogo} alt={`Nápis Družina roka ${site.edition}`} loading="lazy" /></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Družina roka</span><span>Pracovný frontend · Obsah podlieha schváleniu organizátormi</span></div>
  </footer>;
}
