import { useLanguage } from '../language'
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clients } from '../data/clients';
import '../styles/OurClients.css';

export default function OurClients() {
  const language = useLanguage()
  const arabic = language === 'ar'
  const rail = useRef(null);
  const ar = language === 'ar';
  const loopedClients = [...clients, ...clients, ...clients];

  return (
    <section className={`our-clients our-clients--rail ${ar ? 'is-arabic' : 'is-english'}`} dir={ar ? 'rtl' : 'ltr'} aria-labelledby="clients-title">
      <div className="our-clients__rail-head"><div><span>{arabic ? "07 / عملاؤنا" : "07 / OUR CLIENTS"}</span><h2 id="clients-title">{arabic ? "بنينا سوا." : "Built Together."} <em>{arabic ? "وكبرنا سوا." : "Grown Together."}</em></h2></div><p>{ar ? 'العلامات التجارية والأعمال التي تعاونّا معها.' : "Brands and businesses we've collaborated with."}</p></div>
      <div className="our-clients__rail" ref={rail}>
        <div className="our-clients__rail-track" style={{ animation: `${ar ? 'our-clients-arabic' : 'our-clients-english'} 42s linear infinite` }}>
          {loopedClients.map((client, index) => <a className="our-clients__rail-card" key={`${client.id}-${index}`} href={client.website || '#'} onClick={(event) => !client.website && event.preventDefault()} target={client.website ? '_blank' : undefined} rel="noopener noreferrer">{client.logo ? <img loading="lazy" onLoad={(event) => event.currentTarget.classList.add('is-loaded')} src={client.logo} alt={client.name} /> : <strong>{client.name}</strong>}<ArrowUpRight className="our-clients__rail-arrow" size={18} /></a>)}
        </div>
      </div>
      <footer className="our-clients__rail-footer"><span>{ar ? 'مرّر للاستكشاف' : 'Scroll to explore'}</span><span>YOURTECH®</span></footer>
    </section>
  );
}
