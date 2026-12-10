import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Label from '../components/Label';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Stránka sa nenašla');
  return <section className="not-found topo">
    <div className="wrap not-found-inner">
      <Label num="404" tone="night">Stratená stopa</Label>
      <h1 className="page-title">Tu stopa končí.</h1>
      <p className="page-lead">Stránka, ktorú hľadáte, neexistuje alebo sa presunula.</p>
      <Link to="/" viewTransition className="btn btn-primary"><ArrowLeft size={18} aria-hidden="true" />Späť na úvod</Link>
    </div>
  </section>;
}
