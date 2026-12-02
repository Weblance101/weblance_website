import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services, projects } from '../data/siteData';
import { Button, SectionHeading, Reveal } from '../components';
import HeroVisual from '../components/HeroVisual';
import CTA from './shared/CTA';

export default  function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy"><span className="eyebrow"><i/> DIGITAL PARTNER FOR AMBITIOUS BUSINESSES</span>
        <h1>Think digital.<br/><em>Build smart.</em><br/>Grow beyond<span className="yellow">.</span></h1>
        <p>We build thoughtful websites, distinctive brands and digital marketing experiences that help businesses move forward.</p>
        <div className="hero-actions"><Button>Start a project</Button><Button to="/portfolio" secondary>Explore our work</Button></div>
        <div className="hero-note"><span className="note-line"/> Strategy · Design · Development · Growth</div>
      </div>
      <HeroVisual/>
      <div className="hero-index"><span>01 / 05</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="intro-band"><div className="container intro-inner"><span>THE WEBLANCE APPROACH</span><p>Good digital work should look <em>distinctive</em>, work <em>beautifully</em> and make business sense.</p></div></section>
    <section className="section container"><SectionHeading eyebrow="WHAT WE DO" title={<>Digital solutions.<br/><em>Real-world purpose.</em></>} copy="From the first idea to the final launch, we bring the pieces of your digital presence together."/><div className="service-grid">{services.map((s,i)=><Reveal key={s.slug}><Link to={`/services/${s.slug}`} className="service-card"><div className="card-top"><span>{s.number}</span><span className="service-icon">{s.icon}</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="card-bottom"><span>Explore service</span><ArrowUpRight size={18}/></div></Link></Reveal>)}</div></section>
    <section className="manifesto"><div className="container manifesto-inner"><span className="eyebrow">WHY WEBLANCE</span><h2>Not just another website.<br/><em>A better way to show up.</em></h2><p>We combine clear thinking, considered design and dependable development to create digital experiences that support your next stage of growth.</p><Button to="/about" secondary>Get to know us</Button><div className="manifesto-glow"/></div></section>
    <section className="section container"><div className="split-heading"><SectionHeading eyebrow="SELECTED WORK" title={<>Made with purpose.<br/><em>Built to stand out.</em></>}/><Link className="text-link" to="/portfolio">View all work <ArrowUpRight size={17}/></Link></div><div className="project-grid">{projects.map((p,i)=><Reveal key={p.name} className={i===0?'project-featured':''}><Link to="/portfolio" className="project-card"><div className="project-image"><img src={p.image} alt={p.name} loading="lazy"/><span>{p.status}</span></div><div className="project-meta"><div><small>{p.category} / {p.type}</small><h3>{p.name}</h3></div><ArrowUpRight/></div></Link></Reveal>)}</div></section>
    <section className="process-section"><div className="container"><SectionHeading eyebrow="HOW WE WORK" title={<>Clear steps.<br/><em>Good outcomes.</em></>}/><div className="process-grid">{[['01','Discover','We learn about your business, audience and goals.'],['02','Plan','We define the right direction, scope and priorities.'],['03','Create','We design, build and refine your digital solution.'],['04','Launch','We help you launch confidently and plan what comes next.']].map(x=><div className="process-item" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></div></section>
    <CTA/>
  </>;
}
