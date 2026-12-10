import { useEffect, useState, type CSSProperties } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LoginDrawer from './LoginDrawer';
import { site } from '../content/site';

const LOGIN_HASH = '#prihlasenie';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);

  // Starý odkaz „/#prihlasenie“ otvorí prihlásenie.
  useEffect(() => { if (hash === LOGIN_HASH) setLoginOpen(true); }, [hash]);

  function closeLogin() {
    setLoginOpen(false);
    if (hash === LOGIN_HASH) navigate(pathname, { replace: true, preventScrollReset: true });
  }

  const t = site.theme;
  const theme = {
    '--night': t.night, '--night-raised': t.nightRaised, '--paper': t.paper, '--paper-deep': t.paperDeep,
    '--ink': t.ink, '--ink-soft': t.inkSoft, '--fog': t.fog, '--ember': t.ember, '--ember-ink': t.emberInk,
  } as CSSProperties;

  return <div className="app" style={theme}>
    <a href="#obsah" className="skip-link">Preskočiť na obsah</a>
    <Header onLogin={() => setLoginOpen(true)} />
    <main id="obsah" tabIndex={-1}><Outlet /></main>
    <Footer onLogin={() => setLoginOpen(true)} />
    <LoginDrawer open={loginOpen} onClose={closeLogin} />
    <ScrollRestoration />
  </div>;
}
