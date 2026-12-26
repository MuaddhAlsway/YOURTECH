import { useLanguage } from '../../language'
import '../../styles/services/ServicePulse.css'

export default function ServicePulse() {
  const arabic = useLanguage() === 'ar'
  return <section className="service-pulse" aria-labelledby="pulse-title">
    <div className="service-pulse__header"><span>{arabic ? "04 / خدماتنا مع بعض" : "04 / SERVICE PULSE"}</span><span>{arabic ? "نظام واحد / إشارات كثيرة" : "ONE SYSTEM / MANY SIGNALS"}</span></div>
    <div className="service-pulse__stage"><div className="service-pulse__words" lang="en" dir="ltr" aria-hidden="true"><span>STRATEGY</span><span>DESIGN</span><span>CODE</span><span>GROWTH</span></div><div className="service-pulse__core"><i /><strong id="pulse-title">{arabic ? "كل شي" : "Everything"}<br /><em>{arabic ? "مترابط." : "connects."}</em></strong><p>{arabic ? "فكرة وحدة واضحة تقدر تغيّر كل تفصيلة في تجربتك الرقمية." : "One sharp idea can move through every layer of a digital experience."}</p></div><div className="service-pulse__signal"><span>01</span><b>{arabic ? "فكرة" : "IDEA"}</b><i /><span>∞</span><b>{arabic ? "أثر" : "IMPACT"}</b></div></div>
    <footer className="service-pulse__footer"><span>{arabic ? "نشتغل كفريق واحد" : "NO SILOS"}</span><span>{arabic ? "وشغلنا يتطوّر" : "NO STATIC OUTPUT"}</span><span>{arabic ? "وكل خطوة تكمّل الثانية ←" : "JUST CONNECTED WORK →"}</span></footer>
  </section>
}
