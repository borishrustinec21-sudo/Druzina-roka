import { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, CalendarDays, ExternalLink, History as HistoryIcon, RotateCcw, Search, Trophy } from 'lucide-react';
import PageHeading from '../components/PageHeading';
import HistoryGallery from '../components/HistoryGallery';
import { loadHistory } from '../services/historyService';
import type { HistoryEntry } from '../types/content';

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; entries: HistoryEntry[] };

function EntryMeta({ entry }: { entry: HistoryEntry }) {
  return <>
    {entry.winner && <div className="winner-note"><Trophy size={19} aria-hidden="true"/><span><small>VÍŤAZNÁ DRUŽINA</small><strong>{entry.winner}</strong></span></div>}
    {entry.sourceUrl && <a className="text-link" href={entry.sourceUrl} rel="noopener noreferrer" target="_blank">{entry.sourceLabel ?? 'Prečítať viac'} <ExternalLink size={16} aria-hidden="true"/><span className="sr-only">(otvorí sa v novom okne)</span></a>}
  </>;
}

export default function History() {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [query, setQuery] = useState('');

  const load = useCallback(() => {
    let active = true;
    setState({ status: 'loading' });
    loadHistory()
      .then(entries => { if (active) setState({ status: 'ready', entries }); })
      .catch(() => { if (active) setState({ status: 'error' }); });
    return () => { active = false; };
  }, []);
  useEffect(load, [load]);

  const q = query.trim().toLocaleLowerCase('sk');
  const entries = state.status === 'ready' ? state.entries : [];
  const matches = (e: HistoryEntry) => !q || String(e.year).includes(q) || e.title.toLocaleLowerCase('sk').includes(q);
  const published = entries.filter(e => e.published);
  const [featured, ...otherPublished] = published;
  const archive = otherPublished.filter(matches);
  const pending = entries.filter(e => !e.published && matches(e));

  return <div className="inner-page history-page">
    <PageHeading icon={<HistoryIcon size={24}/>} eyebrow="PRÍBEHY, NA KTORÉ SA NEZABÚDA" title="Naša história" description="Každý ročník znamená nové výzvy, silné priateľstvá a družiny, ktoré dokázali niečo výnimočné."/>

    {state.status === 'loading' && <div className="history-loading" role="status" aria-live="polite">
      <span className="skeleton tall"/><span className="skeleton"/><span className="skeleton short"/><span className="sr-only">Načítavam históriu…</span>
    </div>}

    {state.status === 'error' && <div className="history-error" role="alert">
      <AlertTriangle size={24} aria-hidden="true"/>
      <div><strong>Históriu sa nepodarilo načítať.</strong><p>Skontrolujte pripojenie a skúste to znova.</p></div>
      <button type="button" className="btn btn-outline" onClick={load}><RotateCcw size={16} aria-hidden="true"/>Skúsiť znova</button>
    </div>}

    {state.status === 'ready' && <>
      {featured && <article className="history-feature" aria-labelledby={`feature-${featured.year}`}>
        <div className="history-feature-head">
          <div className="history-feature-mark"><span>ROČNÍK</span><strong>{featured.year}</strong></div>
          <div className="history-feature-copy">
            <span className="eyebrow">NAPOSLEDY SME ZAŽILI</span>
            <h2 id={`feature-${featured.year}`}>{featured.title}</h2>
            <p>{featured.summary}</p>
            <EntryMeta entry={featured}/>
          </div>
        </div>
        <HistoryGallery images={featured.images} year={featured.year}/>
      </article>}

      <div className="history-archive-top">
        <div><span className="eyebrow">PREHĽAD ROČNÍKOV</span><h2>Archív Družiny roka</h2><p>Ďalšie ročníky pribudnú, keď organizátori dodajú overené texty a fotografie.</p></div>
        <label className="history-search"><Search size={18} aria-hidden="true"/><span className="sr-only">Hľadať ročník</span><input value={query} onChange={e => setQuery(e.target.value)} type="search" placeholder="Hľadať rok alebo názov…"/></label>
      </div>

      {archive.length > 0 && <div className="archive-list">{archive.map(entry => <article key={entry.year} className="archive-card">
        <header><span className="archive-year">{entry.year}</span><h3>{entry.title}</h3></header>
        <p>{entry.summary}</p>
        <EntryMeta entry={entry}/>
        <HistoryGallery images={entry.images} year={entry.year} compact/>
      </article>)}</div>}

      {pending.length > 0 && <section className="pending-years" aria-labelledby="pending-title">
        <h3 id="pending-title"><CalendarDays size={18} aria-hidden="true"/>Ročníky čakajúce na doplnenie</h3>
        <ul>{pending.map(e => <li key={e.year}>{e.year}</li>)}</ul>
      </section>}

      {q && archive.length === 0 && pending.length === 0 && <p className="empty-state">Pre „{query}“ sme nenašli žiadny ročník.</p>}
      {!q && entries.length === 0 && <p className="empty-state">História zatiaľ neobsahuje žiadne ročníky.</p>}
    </>}
  </div>;
}
