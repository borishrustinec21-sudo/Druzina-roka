import { ArrowRight, ArrowUpRight, BadgeCheck, Compass, FlagTriangleRight, Lightbulb, Map, Sparkles, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';

const stages = [
  { id: '01', icon: <UsersRound size={24}/>, title: 'Dajte dokopy družinu', description: 'Súťažte ako partia, ktorá sa pozná a drží spolu. Pred registráciou si overte podmienky účasti.' },
  { id: '02', icon: <Lightbulb size={24}/>, title: 'Zvládnite online kolá', description: 'Preverte svoju šikovnosť pri otázkach, pátraní a úlohách, ktoré potrebujú tímovú spoluprácu.' },
  { id: '03', icon: <FlagTriangleRight size={24}/>, title: 'Zabojte o finále', description: 'Najúspešnejšie družiny dostanú šancu ukázať, čo v nich je, aj na spoločnom finále.' },
];

export default function Home() {
  return <div className="home-page">
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,24,34,.05) 0%, rgba(9,25,34,.32) 35%, rgba(9,25,34,.91) 70%, rgba(9,25,34,.98) 100%), url("${site.images.hero}")` }} aria-labelledby="home-title">
      <div className="hero-content">
        <span className="hero-chip"><Sparkles size={15}/>{site.hero.eyebrow}</span>
        <p className="hero-edition">{site.editionLabel}</p>
        <h1 id="home-title">{site.hero.title}</h1>
        <p className="hero-description">{site.hero.subtitle}</p>
        <div className="hero-buttons"><Link className="btn btn-primary" to="/pravidla">Pozrieť pravidlá <ArrowUpRight size={18}/></Link><Link className="hero-text-link" to="/historia">Spoznajte históriu <ArrowRight size={18}/></Link></div>
      </div>
      <div className="hero-bottom-label"><span className="hero-line"/>DOBRODRUŽSTVO ZAČÍNA TU</div>
    </section>

    <section className="stats-ribbon" aria-label="Súťaž v číslach">
      {site.stats.map((stat, i) => <div className="stat" key={stat.label}><span className="stat-value">{stat.value}</span><span className="stat-label">{stat.label}</span>{i < site.stats.length - 1 && <span className="stat-divider"/>}</div>)}
    </section>

    <section className="section-intro home-intro">
      <div><div className="eyebrow"><span className="eyebrow-line"/>{site.intro.eyebrow}</div><h2>{site.intro.title}</h2></div>
      <div className="intro-right"><p>{site.intro.description}</p><Link to="/pravidla" className="text-link">Zistiť viac o súťaži <ArrowRight size={17}/></Link></div>
    </section>

    <section className="steps-section">
      <div className="section-top"><div><span className="eyebrow">AKO TO FUNGUJE</span><h2>Tri kroky k veľkému dobrodružstvu</h2></div><span className="section-ornament"><Compass size={38} strokeWidth={1.2}/></span></div>
      <div className="steps-grid">
        {stages.map(s => <article key={s.id} className="step-card"><span className="step-icon">{s.icon}</span><span className="step-id">{s.id}</span><h3>{s.title}</h3><p>{s.description}</p></article>)}
      </div>
    </section>

    <section className="theme-section">
      <div className="theme-copy"><div className="eyebrow"><span className="eyebrow-line"/>TÉMA ROČNÍKA {site.edition}</div><h2>{site.hero.theme}</h2><p>Jediné narodeninové želanie spustilo nečakané putovanie časom. Hrdinka príbehu hľadá tých najšikovnejších, ktorí jej dokážu pomôcť nájsť cestu späť.</p><p>Dokáže to práve vaša družina?</p><div className="theme-badge"><Map size={17}/>Príbeh prevzatý z pôvodnej stránky ročníka {site.edition}</div></div>
      <div className="theme-visual"><img src={site.images.secondaryHero} alt="Grafika ročníka 2026 s motívom cestovania v čase" loading="lazy"/><span className="theme-visual-caption">VIZUÁL ROČNÍKA {site.edition}</span></div>
    </section>

    <section className="cta-band"><span className="cta-star"><BadgeCheck size={25}/></span><div><span className="eyebrow">DRŽTE SPOLU</span><h2>Najlepší príbeh napíšete spoločne.</h2><p>Overte si základné podmienky účasti a pripravte sa na ďalší ročník.</p></div><Link to="/pravidla" className="btn btn-primary">Prejsť na pravidlá <ArrowRight size={18}/></Link></section>
  </div>;
}
