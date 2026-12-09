import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Images, X } from 'lucide-react';
import type { HistoryImage } from '../types/content';

/** Image with a graceful fallback when the file is missing or the URL fails. */
function SafeImage({ image, className, eager = false }: { image: HistoryImage; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className={`photo-fallback ${className ?? ''}`} role="img" aria-label={`Fotografia sa nenačítala: ${image.alt}`}>
      <ImageOff size={22} aria-hidden="true"/><small>Fotografia sa nenačítala</small>
    </span>;
  }
  return <img className={className} src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}/>;
}

type Props = { images?: HistoryImage[]; year: number; compact?: boolean };

export default function HistoryGallery({ images = [], year, compact = false }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  if (images.length === 0) {
    return <div className={`gallery-empty${compact ? ' compact' : ''}`}>
      <Images size={compact ? 20 : 28} aria-hidden="true"/>
      <div><strong>Fotogaléria ročníka {year}</strong><span>Fotografie doplnia organizátori po overení práv na zverejnenie.</span></div>
    </div>;
  }

  const shown = compact ? images.slice(0, 4) : images.slice(0, 5);
  const hidden = images.length - shown.length;
  const step = (delta: number) => setOpen(i => (i === null ? null : (i + delta + images.length) % images.length));
  const current = open !== null ? images[open] : null;

  return <>
    <ul className={`gallery${compact ? ' compact' : ''}${images.length === 1 ? ' single' : ''}`} aria-label={`Fotografie z ročníka ${year}`}>
      {shown.map((image, i) => <li key={image.src + i} className={i === 0 ? 'cover' : undefined}>
        <button type="button" onClick={() => setOpen(i)} aria-label={`Zväčšiť fotografiu: ${image.alt}`}>
          <SafeImage image={image} eager={i === 0}/>
          {i === shown.length - 1 && hidden > 0 && <span className="gallery-more" aria-hidden="true">+{hidden}</span>}
        </button>
      </li>)}
    </ul>
    <dialog ref={dialogRef} className="lightbox" aria-label={`Galéria ročníka ${year}`} onClose={() => setOpen(null)}
      onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      onClick={e => { if (e.target === e.currentTarget) setOpen(null); }}>
      {current && <figure>
        <SafeImage key={open} image={current} className="lightbox-img" eager/>
        <figcaption>
          <span>{current.caption ?? current.alt}{current.credit && <small> · {current.credit}</small>}</span>
          <span className="lightbox-count">{(open ?? 0) + 1} / {images.length}</span>
        </figcaption>
      </figure>}
      <button type="button" className="lightbox-close" onClick={() => setOpen(null)} aria-label="Zavrieť galériu"><X size={22}/></button>
      {images.length > 1 && <>
        <button type="button" className="lightbox-nav prev" onClick={() => step(-1)} aria-label="Predchádzajúca fotografia"><ChevronLeft size={26}/></button>
        <button type="button" className="lightbox-nav next" onClick={() => step(1)} aria-label="Ďalšia fotografia"><ChevronRight size={26}/></button>
      </>}
    </dialog>
  </>;
}
