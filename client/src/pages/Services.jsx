import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/siteData';
import { Reveal } from '../components';
import PageHero from './shared/PageHero';
import CTA from './shared/CTA';

export default  function Services() {
 return <><PageHero eyebrow="OUR SERVICES" title={<>Everything digital.<br/><em>Connected by strategy.</em></>} copy="Practical digital services to help you build your presence, reach your audience and create better customer experiences."/><section className="section container"><div className="service-grid service-grid-page">{services.map(s=><Reveal key={s.slug}><Link to={`/services/${s.slug}`} className="service-card"><div className="card-top"><span>{s.number}</span><span className="service-icon">{s.icon}</span></div><h3>{s.title}</h3><p>{s.desc}</p><ul>{s.tags.map(t=><li key={t}>{t}</li>)}</ul><div className="card-bottom"><span>View details</span><ArrowUpRight size={18}/></div></Link></Reveal>)}</div></section><CTA/></>;
}
