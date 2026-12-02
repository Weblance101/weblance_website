import { ArrowUpRight } from 'lucide-react';
import { Button, whatsappUrl } from '../../components';

export default function CTA() {
  return <section className="cta-section"><div className="container cta-inner"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Let's build something<br/><em>worth remembering.</em></h2><p>Have an idea, a challenge or a project in mind? Let's talk.</p><div className="hero-actions"><Button>Start a project</Button><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={17}/></a></div></div></section>;
}
