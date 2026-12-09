import { ArrowLeft, MapPinOff } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function NotFound() {
  return <div className="not-found"><MapPinOff size={50}/><span className="eyebrow">STRATENÍ V ČASE?</span><h1>Táto stránka neexistuje.</h1><p>Nič sa nedeje. Vráťte sa na začiatok dobrodružstva.</p><Link to="/" className="btn btn-dark"><ArrowLeft size={18}/> Späť na úvod</Link></div>;
}
