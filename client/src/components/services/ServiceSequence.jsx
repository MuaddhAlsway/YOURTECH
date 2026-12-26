import { useLanguage } from '../../language'
import '../../styles/services/ServiceSequence.css'

export default function ServiceSequence() {
  const arabic = useLanguage() === 'ar'
  const steps = [
  ['01', (arabic ? "نفهم" : "Signal"), (arabic ? "نسمع منك ونعرف وين الفرصة الحقيقية." : "We find the real opportunity inside the brief.")],
  ['02', (arabic ? "نخطّط" : "Shape"), (arabic ? "نحوّل الفرصة لخطة واضحة." : "We turn the opportunity into a clear direction.")],
  ['03', (arabic ? "نبني" : "Build"), (arabic ? "نحوّل الخطة لنظام تقدر تستخدمه وتستفيد منه." : "We make the system tangible, useful, and alive.")],
  ['04', (arabic ? "نطلق" : "Release"), (arabic ? "نكون معك وقت الإطلاق ونكمّل معك بعده." : "We launch with momentum, not a handoff.")],
]
  return <section className="service-sequence" aria-labelledby="sequence-title">
    <header className="service-sequence__header"><span>{arabic ? "03 / مراحل التنفيذ" : "03 / THE BUILD SEQUENCE"}</span><span>{arabic ? "من الفكرة للنظام" : "FROM SIGNAL TO SYSTEM"}</span></header>
    <div className="service-sequence__intro"><p>{arabic ? "طريقتنا" : "THE METHOD"}</p><h2 id="sequence-title">{arabic ? "الشغل الزين" : "Good work"}<br /><em>{arabic ? "له إيقاعه." : "has a rhythm."}</em></h2></div>
    <div className="service-sequence__track">{steps.map(([number, title, description], index) => <article className="service-sequence__step" key={number}><div className="service-sequence__node"><span>{number}</span><i /></div><div><h3>{title}</h3><p>{description}</p></div><b>{String(index + 1).padStart(2, '0')}</b></article>)}</div>
    <footer className="service-sequence__footer"><span>{arabic ? "كل خطوة واضحة" : "NO BLACK BOXES"}</span><span>{arabic ? "ونكمّل بنفس الحماس" : "NO LOST MOMENTUM"}</span><span>{arabic ? "لين نوصل لهدفك ←" : "JUST THE NEXT RIGHT MOVE →"}</span></footer>
  </section>
}
