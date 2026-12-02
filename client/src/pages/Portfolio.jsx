import { useState } from 'react';
import { projects } from '../data/siteData';
import PageHero from './shared/PageHero';
import CTA from './shared/CTA';

export default  function Portfolio() {
 const [filter,setFilter]=useState('All');
 const filters=['All','Website','Branding','Marketing'];
 const visible=projects.filter(p=>filter==='All'||p.category===filter);
 return <><PageHero eyebrow="SELECTED WORK" title={<>Ideas made<br/><em>visible.</em></>} copy="A selection of digital work and concepts. Each project is presented honestly, with clear context about its scope."/><section className="section container"><div className="filters">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="project-grid portfolio-grid">{visible.map(p=><article className="project-card" key={p.name}><div className="project-image"><img src={p.image} alt={p.name} loading="lazy"/><span>{p.status}</span></div><div className="project-meta"><div><small>{p.category} / {p.type}</small><h3>{p.name}</h3><p>{p.description}</p></div></div></article>)}</div><p className="portfolio-note">Replace or expand these entries with approved screenshots, live links and verified case-study details before publishing.</p></section><CTA/></>;
}
