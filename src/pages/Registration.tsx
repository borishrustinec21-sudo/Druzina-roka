import { ArrowRight, ClipboardList, Construction, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading';
import { site } from '../content/site';

export default function Registration() {
  return <div className="inner-page"><PageHeading icon={<ClipboardList size={24}/>} eyebrow="PRIPRAVUJEME" title="Registrácia družiny" description="Registračný formulár pribudne po potvrdení jeho polí a napojení na backend."/>
    <div className="registration-placeholder"><span className="registration-big-icon"><Construction size={42}/></span><h2>Zatiaľ nechávame miesto pre formulár.</h2><p>{site.registrationStatus} V pracovnej verzii nezbierame údaje o družinách ani o členoch.</p><div className="reg-actions"><Link to="/pravidla" className="btn btn-dark">Prečítať pravidlá <ArrowRight size={18}/></Link><a href={`mailto:${site.email}`} className="btn btn-outline"><Mail size={18}/> Spýtať sa organizátorov</a></div></div>
  </div>;
}
