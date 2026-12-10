import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import { site } from '../content/site';
import { usePageTitle } from '../hooks/usePageTitle';
import EmailText from '../components/EmailText';

export default function Registration() {
  usePageTitle('Registrácia');
  return <>
    <PageHeader label="Registrácia" title="Registrácia družiny" lead="Formulár na prihlásenie družiny pribudne, keď organizátori potvrdia termíny a podmienky ročníka.">
      <Notice tone="night">{site.registrationStatus}</Notice>
    </PageHeader>
    <section className="section section--paper section--tight" aria-labelledby="reg-now">
      <div className="wrap reg-grid">
        <h2 id="reg-now" className="section-title">Čo môžete urobiť už teraz</h2>
        <ol className="reg-steps">
          <li><span className="reg-num" aria-hidden="true">01</span><div><h3>Prečítajte si pravidlá</h3><p>Overte si vek, počet členov a priebeh súťaže.</p><Link to="/pravidla" viewTransition className="text-link">Pravidlá súťaže<ArrowRight size={18} aria-hidden="true" /></Link></div></li>
          <li><span className="reg-num" aria-hidden="true">02</span><div><h3>Dajte dokopy družinu</h3><p>Súťaží reálne fungujúca družina, ktorá sa pozná a drží spolu.</p></div></li>
          <li><span className="reg-num" aria-hidden="true">03</span><div><h3>Spýtajte sa, čo vás zaujíma</h3><p>Organizátori vám poradia aj pred otvorením registrácie.</p><a href={`mailto:${site.email}`} className="text-link"><Mail size={18} aria-hidden="true" /><EmailText email={site.email} /></a></div></li>
        </ol>
      </div>
    </section>
  </>;
}
