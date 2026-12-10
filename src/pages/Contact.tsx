import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { site } from '../content/site';
import { usePageTitle } from '../hooks/usePageTitle';
import EmailText from '../components/EmailText';

export default function Contact() {
  usePageTitle('Kontakt');
  return <>
    <PageHeader num="04" label="Kontakt" title="Napíšte nám" lead="Máte otázky k súťaži alebo potrebujete poradiť? Ozvite sa organizátorom." />
    <section className="section section--paper section--tight" aria-label="Kontakty">
      <div className="wrap">
        <ul className="contact-list">
          <li className="contact-row">
            <p className="contact-kind">E-mail</p>
            <a className="contact-value" href={`mailto:${site.email}`}><EmailText email={site.email} /></a>
          </li>
          <li className="contact-row">
            <p className="contact-kind">Instagram</p>
            <a className="contact-value" href={site.instagram} target="_blank" rel="noopener noreferrer">@druzinaroka<ArrowUpRight aria-hidden="true" /><span className="sr-only">(otvorí sa v novom okne)</span></a>
          </li>
          <li className="contact-row">
            <p className="contact-kind">Facebook</p>
            <a className="contact-value" href={site.facebook} target="_blank" rel="noopener noreferrer">{site.organizer}<ArrowUpRight aria-hidden="true" /><span className="sr-only">(otvorí sa v novom okne)</span></a>
          </li>
        </ul>
      </div>
    </section>
  </>;
}
