import { useRef, type CSSProperties } from 'react';
import { schedule } from '../content/site';
import { useInView } from '../hooks/useInView';

/** Trasa ročníka: harmonogram ako vyznačená skautská trasa. Kreslí sa raz, keď ju návštevník uvidí. */
export default function Trail() {
  const ref = useRef<HTMLOListElement>(null);
  const drawn = useInView(ref);
  return <ol ref={ref} className="trail" data-drawn={drawn ? '' : undefined}>
    {schedule.map((item, i) => <li key={item.id} className="waypoint" style={{ '--i': i } as CSSProperties}
      data-goal={i === schedule.length - 1 ? '' : undefined}>
      <span className="waypoint-marker" aria-hidden="true" />
      <span className="waypoint-num">{String(i + 1).padStart(2, '0')}</span>
      <h3 className="waypoint-title">{item.title}</h3>
      <p className="waypoint-date">{item.date}</p>
      {item.description && <p className="waypoint-text">{item.description}</p>}
    </li>)}
  </ol>;
}
