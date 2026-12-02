export default function PageHero({eyebrow,title,copy}) {
  return <section className="page-hero container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></section>;
}
