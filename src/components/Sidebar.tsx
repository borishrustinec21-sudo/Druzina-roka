import { useState, type FormEvent } from 'react';
import { ArrowRight, CalendarClock, CircleHelp, Eye, EyeOff, KeyRound, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { schedule, site } from '../content/site';

function LoginForm() {
  const [message, setMessage] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Intentionally no client-side authentication or credential persistence.
    setMessage(true);
  }
  return (
    <section className="sidebar-card login-card" id="prihlasenie" aria-labelledby="login-title">
      <div className="sidebar-card-heading">
        <span className="side-icon"><LockKeyhole size={19}/></span>
        <div><span className="eyebrow dark">PRE SÚŤAŽIACE DRUŽINY</span><h2 id="login-title">Prihlásenie</h2></div>
        <span className="demo-badge">Ukážka</span>
      </div>
      <p className="side-description">Po spustení súťaže sa tu prihlásite do svojho družinového profilu.</p>
      <form onSubmit={handleSubmit} className="login-form" onChange={() => setMessage(false)}>
        <label htmlFor="patrol-code">Kód družiny</label>
        <div className="field-wrap"><UserRound size={18} aria-hidden="true"/><input id="patrol-code" name="usercode" type="text" autoComplete="username" placeholder="Zadajte kód" required /></div>
        <label htmlFor="patrol-password">Heslo</label>
        <div className="field-wrap"><KeyRound size={18} aria-hidden="true"/><input id="patrol-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Zadajte heslo" required />
          <button type="button" className="pw-toggle" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Skryť heslo' : 'Zobraziť heslo'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>
        <button type="submit" className="btn btn-dark login-submit">Prihlásiť sa <ArrowRight size={18}/></button>
      </form>
      {message && <p className="inline-alert" role="status">Toto je zatiaľ ukážka rozhrania. Prihlásenie začne fungovať po napojení na backend. Údaje sa nikam neodoslali.</p>}
      <div className="secure-note"><ShieldCheck size={15}/><span>Zatiaľ iba grafický návrh – bez spracovania hesiel</span></div>
    </section>
  );
}

function Schedule() {
  return (
    <section className="sidebar-card schedule-card" aria-labelledby="schedule-title">
      <div className="sidebar-card-heading schedule-title-wrap">
        <span className="side-icon yellow"><CalendarClock size={19}/></span>
        <div><span className="eyebrow dark">ČASOVÝ PLÁN</span><h2 id="schedule-title">Harmonogram</h2></div>
      </div>
      {!site.datesConfirmed && <p className="schedule-warning">{site.scheduleNotice}</p>}
      <ol className="schedule-list">
        {schedule.map((item, index) => <li key={item.id}>
          <span className="schedule-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="schedule-text"><strong>{item.title}</strong><small>{item.date}</small></span>
        </li>)}
      </ol>
      <Link to="/pravidla" className="text-link">Pozrieť pravidlá <ArrowRight size={16}/></Link>
    </section>
  );
}

function ContactHelp() {
  return <section className="help-card">
    <div className="help-icon"><CircleHelp size={23}/></div>
    <h2>Máte otázku?</h2>
    <p>Organizátori vám radi pomôžu.</p>
    <a href={`mailto:${site.email}`}><Mail size={16}/>{site.email}</a>
  </section>;
}

export default function Sidebar() {
  return <aside className="sidebar" aria-label="Prihlásenie a harmonogram"><LoginForm/><Schedule/><ContactHelp/></aside>;
}
