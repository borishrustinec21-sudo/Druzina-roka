import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import { rules } from '../content/rules';
import { site } from '../content/site';
import { usePageTitle } from '../hooks/usePageTitle';

const anchor = (id: string) => `pravidla-${id}`;

/** Zvýrazní v obsahu tú časť pravidiel, ktorú práve čítate. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-30% 0px -60% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = rules.map(r => anchor(r.id));

export default function Rules() {
  usePageTitle('Pravidlá');
  const active = useActiveSection(ids);
  return <>
    <PageHeader num="02" label="Pravidlá" title="Pravidlá súťaže" lead="Kto sa môže zapojiť, ako prebiehajú kolá a čo bude vaša družina potrebovať.">
      {!site.datesConfirmed && <Notice tone="night">{site.rulesNotice}</Notice>}
    </PageHeader>
    <section className="section section--paper section--tight" aria-label="Pravidlá">
      <div className="wrap">
        <dl className="facts">
          {site.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
        </dl>
        <div className="doc">
          <nav className="doc-index" aria-label="Obsah pravidiel">
            <p className="doc-index-title">Obsah</p>
            <ol>
              {rules.map((section, i) => <li key={section.id}>
                <a href={`#${anchor(section.id)}`} aria-current={active === anchor(section.id) ? 'location' : undefined}>
                  <span>{String(i + 1).padStart(2, '0')}</span>{section.title}
                </a>
              </li>)}
            </ol>
          </nav>
          <div className="doc-body">
            {rules.map((section, i) => <section key={section.id} id={anchor(section.id)} className="doc-section" aria-labelledby={`${anchor(section.id)}-title`}>
              <p className="doc-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
              <div>
                <h2 id={`${anchor(section.id)}-title`} className="doc-title">{section.title}</h2>
                {section.paragraphs.map(p => <p key={p}>{p}</p>)}
              </div>
            </section>)}
            <div className="doc-help">
              <p>Potrebujete výnimku alebo vysvetlenie pravidiel? Napíšte organizátorom.</p>
              <Link to="/kontakt" viewTransition className="text-link">Kontakt<ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}
