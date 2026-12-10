import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import Label from '../components/Label';
import Notice from '../components/Notice';
import Trail from '../components/Trail';
import { site } from '../content/site';
import { useHistory } from '../hooks/useHistory';
import { usePageTitle } from '../hooks/usePageTitle';

function Hero() {
  return <section className="hero" aria-labelledby="home-title">
    <div className="hero-media">
      <img src={site.images.hero} alt={site.images.heroAlt} width="1920" height="960" fetchPriority="high" />
    </div>
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <Label tone="night">{site.hero.eyebrow}</Label>
        <h1 id="home-title" className="hero-title">
          {site.brand.split(' ').map((word, i) => <span className="hero-line" key={word}>
            <span style={{ '--d': i } as CSSProperties}>{word}</span>
          </span>)}
        </h1>
        <p className="hero-edition">
          <span className="hero-edition-year">Ročník {site.edition}</span>
          <span className="hero-edition-theme">{site.story.title}</span>
        </p>
        <p className="hero-lead">{site.hero.lead}</p>
        <div className="hero-actions">
          <Link to={site.hero.primaryCta.to} viewTransition className="btn btn-primary">{site.hero.primaryCta.label}<ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to={site.hero.secondaryCta.to} viewTransition className="btn btn-ghost">{site.hero.secondaryCta.label}</Link>
        </div>
      </div>
    </div>
    <div className="wrap">
      <dl className="hero-facts">
        {site.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
      </dl>
    </div>
  </section>;
}

function HowItWorks() {
  return <section className="section section--paper" aria-labelledby="how-title">
    <div className="wrap">
      <div className="section-head">
        <div>
          <Label num="01">Ako to funguje</Label>
          <h2 id="how-title" className="section-title">{site.intro.title}</h2>
        </div>
        <p className="section-lead">{site.intro.description}</p>
      </div>
      <ol className="steps">
        {site.steps.map(step => <li key={step.id} className="step">
          <span className="step-num" aria-hidden="true">{step.id}</span>
          <h3 className="step-title">{step.title}</h3>
          <p>{step.description}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}

function Route() {
  return <section className="section section--night topo" aria-labelledby="trail-title">
    <div className="wrap">
      <div className="section-head">
        <div>
          <Label num="02" tone="night">{`Trasa ročníka ${site.edition}`}</Label>
          <h2 id="trail-title" className="section-title">{site.trail.title}</h2>
        </div>
        {!site.datesConfirmed && <Notice tone="night">{site.scheduleNotice}</Notice>}
      </div>
      <Trail />
    </div>
  </section>;
}

function Story() {
  return <section className="section section--paper" aria-labelledby="story-title">
    <div className="wrap story-grid">
      <div className="story-copy">
        <Label num="03">{`Téma ročníka ${site.edition}`}</Label>
        <h2 id="story-title" className="statement">{site.story.title}</h2>
        {site.story.paragraphs.map(p => <p key={p}>{p}</p>)}
      </div>
      <figure className="story-art frame">
        <img src={site.images.theme} alt={site.story.imageAlt} width="1500" height="900" loading="lazy" />
      </figure>
    </div>
  </section>;
}

function FromHistory() {
  const { state } = useHistory();
  const latest = state.status === 'ready' ? state.entries.find(e => e.published) : undefined;
  if (!latest) return null;
  return <section className="section section--paper-deep" aria-labelledby="past-title">
    <div className="wrap">
      <Label num="04">Z histórie</Label>
      <div className="past-grid">
        <p className="past-year" aria-hidden="true">{latest.year}</p>
        <div className="past-copy">
          <h2 id="past-title" className="section-title"><span className="sr-only">Ročník {latest.year}: </span>{latest.title}</h2>
          <p>{latest.summary}</p>
          {latest.winner && <p className="winner"><Trophy size={20} aria-hidden="true" /><span><small>Víťazná družina</small>{latest.winner}</span></p>}
          <Link to="/historia" viewTransition className="text-link">Celá história súťaže<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </section>;
}

function Closing() {
  return <section className="section section--ember" aria-labelledby="close-title">
    <div className="wrap close-grid">
      <h2 id="close-title" className="statement">{site.cta.title}</h2>
      <div className="close-side">
        <p>{site.cta.text}</p>
        <div className="close-actions">
          <Link to="/pravidla" viewTransition className="btn btn-ink">Prečítať pravidlá<ArrowRight size={18} aria-hidden="true" /></Link>
          <a href={`mailto:${site.email}`} className="btn btn-outline-ink">Napísať organizátorom</a>
        </div>
      </div>
    </div>
  </section>;
}

export default function Home() {
  usePageTitle();
  return <>
    <Hero />
    <HowItWorks />
    <Route />
    <Story />
    <FromHistory />
    <Closing />
  </>;
}
