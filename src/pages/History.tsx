import { useState } from 'react';
import { AlertTriangle, ExternalLink, RotateCcw, Search, Trophy } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HistoryGallery from '../components/HistoryGallery';
import Label from '../components/Label';
import { useHistory } from '../hooks/useHistory';
import { usePageTitle } from '../hooks/usePageTitle';
import type { HistoryEntry } from '../types/content';

function EntryMeta({ entry }: { entry: HistoryEntry }) {
  return <>
    {entry.winner && <p className="winner"><Trophy size={20} aria-hidden="true" /><span><small>Víťazná družina</small>{entry.winner}</span></p>}
    {entry.sourceUrl && <a className="text-link" href={entry.sourceUrl} rel="noopener noreferrer" target="_blank">{entry.sourceLabel ?? 'Prečítať viac'}<ExternalLink size={16} aria-hidden="true" /><span className="sr-only">(otvorí sa v novom okne)</span></a>}
  </>;
}

export default function History() {
  usePageTitle('História');
  const { state, reload } = useHistory();
  const [query, setQuery] = useState('');

  const q = query.trim().toLocaleLowerCase('sk');
  const entries = state.status === 'ready' ? state.entries : [];
  const matches = (e: HistoryEntry) => !q || String(e.year).includes(q) || e.title.toLocaleLowerCase('sk').includes(q);
  const published = entries.filter(e => e.published);
  const [featured, ...otherPublished] = published;
  const archive = otherPublished.filter(matches);
  const pending = entries.filter(e => !e.published && matches(e));

  return <>
    <PageHeader num="03" label="História" title="Naša história" lead="Každý ročník znamená nové výzvy, silné priateľstvá a družiny, ktoré dokázali niečo výnimočné." />

    {state.status === 'loading' && <section className="section section--paper section--tight">
      <div className="wrap history-loading" role="status" aria-live="polite">
        <span className="skeleton tall" /><span className="skeleton" /><span className="skeleton short" /><span className="sr-only">Načítavam históriu…</span>
      </div>
    </section>}

    {state.status === 'error' && <section className="section section--paper section--tight">
      <div className="wrap">
        <div className="history-error" role="alert">
          <AlertTriangle size={24} aria-hidden="true" />
          <div><strong>Históriu sa nepodarilo načítať.</strong><p>Skontrolujte pripojenie a skúste to znova.</p></div>
          <button type="button" className="btn btn-outline-ink" onClick={reload}><RotateCcw size={16} aria-hidden="true" />Skúsiť znova</button>
        </div>
      </div>
    </section>}

    {state.status === 'ready' && <>
      {featured && <section className="section section--paper section--tight" aria-labelledby={`rocnik-${featured.year}`}>
        <div className="wrap">
          <Label>Naposledy sme zažili</Label>
          <article>
            <div className="featured">
              <p className="featured-year" aria-hidden="true">{featured.year}</p>
              <div className="featured-copy">
                <h2 id={`rocnik-${featured.year}`} className="section-title"><span className="sr-only">Ročník {featured.year}: </span>{featured.title}</h2>
                <p>{featured.summary}</p>
                <EntryMeta entry={featured} />
              </div>
            </div>
            <HistoryGallery images={featured.images} year={featured.year} />
          </article>
        </div>
      </section>}

      <section className="section section--paper-deep section--tight" aria-labelledby="archiv-title">
        <div className="wrap">
          <div className="archive-head">
            <div>
              <Label>Prehľad ročníkov</Label>
              <h2 id="archiv-title" className="section-title">Archív Družiny roka</h2>
              <p className="section-lead">Ďalšie ročníky pribudnú, keď organizátori dodajú overené texty a fotografie.</p>
            </div>
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Hľadať ročník</span>
              <input value={query} onChange={e => setQuery(e.target.value)} type="search" placeholder="Hľadať rok alebo názov…" />
            </label>
          </div>

          {archive.length > 0 && <ul className="archive-list">
            {archive.map(entry => <li key={entry.year} className="archive-row">
              <p className="archive-year">{entry.year}</p>
              <div>
                <h3 className="archive-title">{entry.title}</h3>
                <p>{entry.summary}</p>
                <EntryMeta entry={entry} />
                <HistoryGallery images={entry.images} year={entry.year} compact />
              </div>
            </li>)}
          </ul>}

          {pending.length > 0 && <div className="pending">
            <h3 className="pending-title">Ročníky čakajúce na doplnenie</h3>
            <ul>{pending.map(e => <li key={e.year}>{e.year}</li>)}</ul>
          </div>}

          {q && archive.length === 0 && pending.length === 0 && <p className="empty-state">Pre „{query}“ sme nenašli žiadny ročník.</p>}
          {!q && entries.length === 0 && <p className="empty-state">História zatiaľ neobsahuje žiadne ročníky.</p>}
        </div>
      </section>
    </>}
  </>;
}
