import { useLanguage } from '../../language'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import '../../styles/services/ServiceLens.css'

export default function ServiceLens() {
  const arabic = useLanguage() === 'ar'
  const lenses = [
  ['01', (arabic ? "عندي فكرة" : "I have an idea"), (arabic ? "خلّنا نوضّح ملامحها." : "Give it a clear shape."), [(arabic ? "الاستراتيجية" : "Strategy"), (arabic ? "تصميم تجربة المستخدم وواجهاته" : "UI/UX Design"), (arabic ? "تطوير المواقع" : "Web Development")]],
  ['02', (arabic ? "أبي أكبر مشروعي" : "I need to grow"), (arabic ? "نبني لك نظام يواكب نموّك." : "Build the system behind the momentum."), [(arabic ? "التجارة الإلكترونية" : "E-commerce"), (arabic ? "البرمجيات السحابية والتطبيقات" : "SaaS & Software")]],
  ['03', (arabic ? "أبي أطوّر مشروعي" : "I need to evolve"), (arabic ? "نحدّد سوا وش تحتاج النسخة الجاية." : "Make the next version feel inevitable."), [(arabic ? "تصميم تجربة المستخدم وواجهاته" : "UI/UX Design"), (arabic ? "تطوير المواقع" : "Web Development"), (arabic ? "البرمجيات السحابية والتطبيقات" : "SaaS & Software")]],
]
  const [active, setActive] = useState(0)
  const lens = lenses[active]
  return <section className="service-lens" aria-labelledby="service-lens-title">
    <header className="service-lens__header"><span>{arabic ? "02 / حدّد وجهتك" : "02 / FIND YOUR DIRECTION"}</span><span>{arabic ? "دليل الخدمات" : "THE SERVICE LENS"}</span></header>
    <div className="service-lens__layout">
      <div className="service-lens__intro"><p className="service-lens__eyebrow">{arabic ? "نبدأ بسؤال" : "START WITH THE QUESTION"}</p><h2 id="service-lens-title">{arabic ? "وين وصلت" : "Where are"}<br /><em>{arabic ? "الحين؟" : "you now?"}</em></h2><p>{arabic ? "اختر أقرب وصف لوضعك، وبنوريك وش يناسبك." : "Choose the closest starting point. We’ll show you the route."}</p></div>
      <div className="service-lens__choices">{lenses.map(([number, title, subtitle], index) => <button type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} key={number}><span>{number}</span><strong>{title}</strong><small>{subtitle}</small><i>↗</i></button>)}</div>
      <div className="service-lens__answer"><span className="service-lens__answer-label">{arabic ? "مسارك /" : "YOUR ROUTE /"} {lens[0]}</span><h3>{lens[1]}</h3><p>{lens[2]}</p><div className="service-lens__route">{lens[3].map((item, index) => <span key={item}><b>0{index + 1}</b>{item}</span>)}</div><a href="mailto:hello@yourtech.com?subject=Find%20my%20YourTech%20route">{arabic ? "ساعدوني أختار" : "Find my route"} <ArrowUpRight size={17} /></a></div>
    </div>
  </section>
}
