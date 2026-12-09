import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Compass, FlagTriangleRight, Lightbulb, Map, Sparkles, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';

const icons: Record<string, ReactNode> = {
  team: <UsersRound size={24}/>, idea: <Lightbulb size={24}/>, flag: <FlagTriangleRight size={24}/>, map: <Map size={24}/>, compass: <Compass size={24}/>,
};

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
        {site.steps.map(s => <article key={s.id} className="step-card"><span className="step-icon" aria-hidden="true">{icons[s.icon] ?? icons.compass}</span><span className="step-id">{s.id}</span><h3>{s.title}</h3><p>{s.description}</p></article>)}
      </div>
    </section>

    <section className="theme-section">
      <div className="theme-copy"><div className="eyebrow"><span className="eyebrow-line"/>TÉMA ROČNÍKA {site.edition}</div><h2>{site.story.title}</h2>{site.story.paragraphs.map(p => <p key={p}>{p}</p>)}<div className="theme-badge"><Map size={17} aria-hidden="true"/>{site.story.sourceNote}</div></div>
      <div className="theme-visual"><img src={site.images.secondaryHero} alt={site.story.imageAlt} loading="lazy"/><span className="theme-visual-caption">VIZUÁL ROČNÍKA {site.edition}</span></div>
    </section>

    <section className="cta-band"><span className="cta-star"><BadgeCheck size={25}/></span><div><span className="eyebrow">{site.cta.eyebrow}</span><h2>{site.cta.title}</h2><p>{site.cta.text}</p></div><Link to="/pravidla" className="btn btn-primary">Prejsť na pravidlá <ArrowRight size={18}/></Link></section>
  </div>;
}
