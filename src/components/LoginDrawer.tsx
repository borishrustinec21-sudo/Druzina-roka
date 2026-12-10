import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, KeyRound, ShieldCheck, UserRound, X } from 'lucide-react';
import { useModalDialog } from '../hooks/useModalDialog';

type Props = { open: boolean; onClose: () => void };

/**
 * Prihlásenie pre súťažiace družiny. Zatiaľ IBA UKÁŽKA vzhľadu:
 * nič sa neodosiela ani neukladá. Skutočné prihlásenie dodá backend.
 */
export default function LoginDrawer({ open, onClose }: Props) {
  const ref = useModalDialog(open);
  const codeRef = useRef<HTMLInputElement>(null);
  const id = useId();
  // Po otvorení skočí kurzor rovno do poľa „Kód družiny“.
  useEffect(() => { if (open) codeRef.current?.focus(); }, [open]);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(true);
  }

  return <dialog ref={ref} className="drawer" aria-labelledby={`${id}-title`} onClose={onClose}
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="drawer-inner topo">
      <div className="drawer-top">
        <p className="label label--night"><span className="label-trail" aria-hidden="true" /><span>Pre súťažiace družiny</span></p>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Zavrieť prihlásenie"><X size={22} /></button>
      </div>
      <h2 id={`${id}-title`} className="drawer-title">Prihlásenie <span className="badge">Ukážka</span></h2>
      <p className="drawer-text">Po spustení súťaže sa tu prihlásite do profilu svojej družiny.</p>
      <form className="login-form" onSubmit={handleSubmit} onChange={() => setMessage(false)}>
        <label htmlFor={`${id}-code`}>Kód družiny</label>
        <div className="field"><UserRound size={18} aria-hidden="true" />
          <input ref={codeRef} id={`${id}-code`} name="usercode" type="text" autoComplete="username" placeholder="Zadajte kód" required />
        </div>
        <label htmlFor={`${id}-password`}>Heslo</label>
        <div className="field"><KeyRound size={18} aria-hidden="true" />
          <input id={`${id}-password`} name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Zadajte heslo" required />
          <button type="button" className="field-toggle" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Skryť heslo' : 'Zobraziť heslo'} aria-pressed={showPassword}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <button type="submit" className="btn btn-primary btn-block">Prihlásiť sa <ArrowRight size={18} aria-hidden="true" /></button>
      </form>
      {message && <p className="drawer-status" role="status">Prihlásenie zatiaľ nefunguje. Spustí sa po napojení na systém organizátorov. Údaje sa nikam neodoslali.</p>}
      <p className="drawer-note"><ShieldCheck size={16} aria-hidden="true" />Ukážka rozhrania: heslá sa nespracúvajú ani neukladajú.</p>
    </div>
  </dialog>;
}
