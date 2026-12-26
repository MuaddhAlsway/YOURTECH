import { useLanguage } from '../../language'
import { ArrowUpRight } from 'lucide-react'
import '../../styles/services/ServicesCTA.css'

export default function ServicesCTA() {
  const arabic = useLanguage() === 'ar'
  return <section className="services-cta" aria-labelledby="services-cta-title">
    <div className="services-cta__stamp" lang="en" dir="ltr" aria-hidden="true">NEXT<br />MOVE</div>
    <div className="services-cta__top"><span>{arabic ? "05 / دورك" : "05 / YOUR TURN"}</span><span>{arabic ? "نهاية دليل الخدمات" : "END OF SERVICES INDEX"}</span></div>
    <div className="services-cta__content"><p>{arabic ? "مو لازم تكون كل التفاصيل جاهزة." : "NO PERFECT BRIEF REQUIRED."}</p><h2 id="services-cta-title">{arabic ? "وش في" : "Bring us"}<br /><em>{arabic ? "بالك؟" : "the question."}</em></h2><a href="mailto:hello@yourtech.com?subject=Let%27s%20work%20together">{arabic ? "خلّنا نتكلّم" : "Start the conversation"} <ArrowUpRight size={18} /></a></div>
    <div className="services-cta__note">{arabic ? "بنساعدك تختار" : "We’ll help you find"}<br />{arabic ? "الخطوة اللي تناسبك." : "the right way forward."}</div>
    <footer><span>{arabic ? "يورتيك / الرياض" : "YOURTECH® / RIYADH"}</span><span>HELLO@YOURTECH.COM</span></footer>
  </section>
}
