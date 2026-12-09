import { ArrowUpRight, Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import PageHeading from '../components/PageHeading';
import { site } from '../content/site';

export default function Contact() {
  return <div className="inner-page"><PageHeading icon={<MessageCircle size={24}/>} eyebrow="SME TU PRE VÁS" title="Kontakt" description="Máte otázky k súťaži alebo potrebujete poradiť? Ozvite sa organizátorom."/>
    <div className="contact-cards"><a className="contact-card" href={`mailto:${site.email}`}><span className="contact-icon"><Mail size={25}/></span><span className="eyebrow dark">NAPÍŠTE NÁM</span><h2>E-mail</h2><p>{site.email}</p><span className="contact-arrow"><Send size={20}/></span></a><a className="contact-card" href={site.instagram} rel="noopener noreferrer" target="_blank"><span className="contact-icon"><Instagram size={25}/></span><span className="eyebrow dark">SLEDUJTE NÁS</span><h2>Instagram</h2><p>@druzinaroka</p><span className="contact-arrow"><ArrowUpRight size={20}/></span></a></div>
    <div className="contact-note"><strong>Priamy kontaktný formulár zatiaľ nepripravujeme.</strong><p>Podľa pôvodnej stránky je kontaktnou cestou e-mail organizátorov. Formuláre sa doplnia až po dodaní zadania a backendového API.</p></div>
  </div>;
}
