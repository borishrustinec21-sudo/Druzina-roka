import { AlertCircle, ArrowRight, BookOpen, CheckCircle2, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading';
import { rules } from '../content/rules';

export default function Rules() {
  return <div className="inner-page">
    <PageHeading icon={<BookOpen size={24}/>} eyebrow="VŠETKO NA JEDNOM MIESTE" title="Pravidlá súťaže" description="Zistite, kto sa môže prihlásiť, ako prebiehajú kolá a čo bude vaša družina potrebovať."/>
    <div className="rules-disclaimer"><AlertCircle size={21}/><div><strong>Predbežné pravidlá</strong><p>Text vychádza z pôvodného projektu pre rok 2026. Organizátori musia potvrdiť pravidlá a presné termíny nového ročníka pred zverejnením.</p></div></div>
    <div className="rules-facts"><div><UsersRound size={23}/><strong>5–7</strong><span>členov družiny</span></div><div><CheckCircle2 size={23}/><strong>11–15</strong><span>rokov</span></div><div><BookOpen size={23}/><strong>3</strong><span>online kolá</span></div></div>
    <section className="rules-accordion" aria-labelledby="sections-title"><div className="section-top"><div><span className="eyebrow">PODMIENKY A PRIEBEH</span><h2 id="sections-title">Čo treba vedieť</h2></div></div>
      {rules.map((section, index) => <details key={section.id} className="rule-detail" open={index === 0}><summary><span className="rule-index">{String(index + 1).padStart(2, '0')}</span><span className="rule-title">{section.title}</span><span className="rule-plus" aria-hidden="true"/></summary><div className="rule-body">{section.paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}</div></details>)}
    </section>
    <div className="info-bottom"><span className="info-bottom-icon"><AlertCircle size={22}/></span><div><h3>Niečo vám nie je jasné?</h3><p>Ak potrebujete výnimku alebo vysvetlenie pravidiel, kontaktujte organizátorov.</p></div><Link to="/kontakt" className="text-link">Napíšte nám <ArrowRight size={17}/></Link></div>
  </div>;
}
