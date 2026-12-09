import { useEffect, type CSSProperties } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rules from './pages/Rules';
import History from './pages/History';
import Contact from './pages/Contact';
import Registration from './pages/Registration';
import NotFound from './pages/NotFound';
import { site } from './content/site';

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        // Jump straight into the login form when the "Prihlásenie" link is used.
        if (id === 'prihlasenie') document.getElementById('patrol-code')?.focus({ preventScroll: true });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  const theme = {
    '--ink': site.theme.ink,
    '--navy': site.theme.navy,
    '--deep': site.theme.deep,
    '--accent': site.theme.accent,
    '--accent-strong': site.theme.accentStrong,
    '--accent-soft': site.theme.accentSoft,
    '--accent-pale': site.theme.accentPale,
    '--sky': site.theme.sky,
    '--paper': site.theme.paper,
    '--surface': site.theme.surface,
  } as CSSProperties;
  return <div className="app" style={theme}>
    <a href="#main-content" className="skip-link">Preskočiť na obsah</a>
    <Header/>
    <div className="site-notice" role="note"><div className="container"><span className="notice-dot" aria-hidden="true"/>{site.notice}</div></div>
    <div className="container layout-grid">
      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/pravidla" element={<Rules/>}/>
          <Route path="/historia" element={<History/>}/>
          <Route path="/kontakt" element={<Contact/>}/>
          <Route path="/registracia" element={<Registration/>}/>
          {/* Backward-compatible URLs from the previous Next.js website. */}
          <Route path="/rules" element={<Navigate replace to="/pravidla"/>}/>
          <Route path="/history" element={<Navigate replace to="/historia"/>}/>
          <Route path="/contact" element={<Navigate replace to="/kontakt"/>}/>
          <Route path="/registration" element={<Navigate replace to="/registracia"/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </main>
      <Sidebar/>
    </div>
    <Footer/>
  </div>;
}
