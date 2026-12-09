import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, ExternalLink, History as HistoryIcon, ImageOff, Search, Trophy } from 'lucide-react';
import PageHeading from '../components/PageHeading';
import { loadHistory } from '../services/historyService';
import type { HistoryEntry } from '../types/content';

export default function History() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [query, setQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<number | null>(2025);
  useEffect(() => { let mounted = true; void loadHistory().then((data) => { if (mounted) setEntries(data); }); return () => { mounted = false; }; }, []);
  const filtered = entries.filter(e => String(e.year).includes(query.trim()) || e.title.toLocaleLowerCase('sk').includes(query.trim().toLocaleLowerCase('sk')));
  return <div className="inner-page history-page">
    <PageHeading icon={<HistoryIcon size={24}/>} eyebrow="PRÍBEHY, NA KTORÉ SA NEZABÚDA" title="Naša história" description="Každý ročník znamená nové výzvy, silné priateľstvá a družiny, ktoré dokázali niečo výnimočné."/>
    {entries.filter(e => e.published).slice(0, 1).map(e => <article key={e.year} className="history-feature"><div className="history-feature-mark"><span>ROČNÍK</span><strong>{e.year}</strong><Trophy size={33}/></div><div className="history-feature-copy"><span className="eyebrow">SPOMIENKA NA ROČNÍK {e.year}</span><h2>{e.title}</h2><p>{e.summary}</p>{e.winner && <div className="winner-note"><Trophy size={19}/><span><small>VÍŤAZNÁ DRUŽINA</small><strong>{e.winner}</strong></span></div>}{e.sourceUrl && <a className="text-link" href={e.sourceUrl} rel="noopener noreferrer" target="_blank">{e.sourceLabel ?? 'Prečítať viac'} <ExternalLink size={16}/></a>}</div></article>)}
    <div className="history-archive-top"><div><span className="eyebrow">PREHĽAD ROČNÍKOV</span><h2>Archív družiny roka</h2><p>Obsah archívu bude neskôr načítaný z API. Zatiaľ obsahuje overený záznam 2025 a pracovné položky ostatných rokov.</p></div><label className="history-search"><Search size={18} aria-hidden="true"/><span className="sr-only">Hľadať ročník</span><input value={query} onChange={e => setQuery(e.target.value)} type="search" placeholder="Hľadať rok..."/></label></div>
    <div className="history-grid">{filtered.map(entry => <article className={`year-card${selectedYear === entry.year ? ' selected' : ''}`} key={entry.year}><button type="button" onClick={() => setSelectedYear(selectedYear === entry.year ? null : entry.year)} aria-expanded={selectedYear === entry.year}>
      <span className="year-icon"><CalendarDays size={19}/></span><span><small>ROČNÍK</small><strong>{entry.year}</strong></span><ArrowRight className="year-arrow" size={19}/>
    </button>{selectedYear === entry.year && <div className="year-details"><p>{entry.summary}</p>{entry.winner && <p><strong>Víťaz: </strong>{entry.winner}</p>}{!entry.published && <span className="awaiting-content"><ImageOff size={16}/> Fotografie a texty budú doplnené</span>}</div>}</article>)}</div>
    {filtered.length === 0 && <p className="empty-state">Pre zadaný výraz sme nenašli žiadny ročník.</p>}
    <div className="history-end"><span>✳</span>Všetky príbehy ešte čakajú na svoje miesto. <span>✳</span></div>
  </div>;
}
