import { Check } from 'lucide-react';
import { services } from '../data/siteData';
import { Button } from '../components';
import PageHero from './shared/PageHero';
import CTA from './shared/CTA';

export default  function ServiceDetail({slug}) {
 const service=services.find(s=>s.slug===slug);
 if(!service) return <PageHero eyebrow="SERVICE" title={<>Service coming<br/><em>into focus.</em></>} copy="Contact us to discuss what your business needs." />;
 return <><PageHero eyebrow={`SERVICE ${service.number}`} title={<>{service.title.split(' ').slice(0,-1).join(' ')}<br/><em>{service.title.split(' ').slice(-1)}</em></>} copy={service.desc}/><section className="section container detail-layout"><div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>A solution shaped<br/><em>around your goals.</em></h2><p>Every project starts with understanding your business, your customers and what success should look like. We then agree the right scope and deliverables before work begins.</p><Button>Discuss this service</Button></div><div className="detail-list">{service.tags.map((t,i)=><div key={t}><span>0{i+1}</span><h3>{t}</h3><Check/></div>)}</div></section><CTA/></>;
}
