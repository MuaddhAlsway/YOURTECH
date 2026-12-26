import { useLanguage } from '../../language'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../styles/services/ServicesHero.css'
import '../../styles/services/ServicesCapabilities.css'
import '../../styles/services/ServicesRefine.css'
import '../../styles/services/ServicesClickable.css'

export default function ServicesHero() {
  const arabic = useLanguage() === 'ar'
  const services = [
  ['web-development', (arabic ? "تطوير المواقع" : "Web Development"), (arabic ? "نافذة متصفّح متحرّكة تعرض لك الموقع مباشرة" : "Animated browser window with a live website preview"), [(arabic ? "مواقع تسويقية" : "Marketing sites"), (arabic ? "تطبيقات ويب" : "Web apps"), (arabic ? "ربط أنظمة إدارة المحتوى" : "CMS integration")]],
  ['ui-ux-design', (arabic ? "تصميم تجربة المستخدم وواجهاته" : "UI/UX Design"), (arabic ? "مخطّط تفاعلي يتحوّل قدامك لواجهة متكاملة" : "Interactive wireframe transforming into a polished interface"), [(arabic ? "رحلات المستخدم" : "User journeys"), (arabic ? "مخططات أولية" : "Wireframes"), (arabic ? "أنظمة تصميم" : "Design systems")]],
  ['ecommerce', (arabic ? "التجارة الإلكترونية" : "E-commerce"), (arabic ? "معرض منتجات عائم وواجهة لإتمام الشراء" : "Floating product gallery and checkout interface"), [(arabic ? "واجهات المتاجر" : "Storefronts"), (arabic ? "خطوات الدفع" : "Checkout flows"), (arabic ? "أنظمة الطلبات" : "Order systems")]],
  ['saas-software', (arabic ? "البرمجيات السحابية والتطبيقات" : "SaaS & Software"), (arabic ? "لوحة تحليلات تفاعلية تعرض بيانات متغيّرة" : "Dynamic analytics dashboard with animated data"), [(arabic ? "استراتيجية المنتج" : "Product strategy"), (arabic ? "لوحات تحكّم" : "Dashboards"), (arabic ? "أنظمة تكبر معك" : "Scalable systems")]],
]
  const [selectedService, setSelectedService] = useState(null)

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setSelectedService(null)
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = selectedService ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = '' }
  }, [selectedService])

  return <section className="services-hero" aria-labelledby="services-hero-title">
    <div className="services-hero__noise" />
    <header className="services-hero__top"><span>YOURTECH® / 01</span><span>{arabic ? "دليل الخدمات" : "SERVICES INDEX"}</span><span>{arabic ? "الرياض / السعودية" : "RIYADH / SAUDI ARABIA"}</span></header>
    <div className="services-hero__layout">
      <aside className="services-hero__rail"><b>{arabic ? "انزل" : "SCROLL"}</b><span>{arabic ? "وش يصير خلف الكواليس" : "THE WORK BEHIND THE WORK"}</span><i>↓</i></aside>
      <div className="services-hero__intro"><p className="services-hero__eyebrow">{arabic ? "وش نبني لك؟" : "WHAT WE BUILD"}</p><h1 id="services-hero-title">{arabic ? "خطوتك الجاية" : "A sharper"}<br /><em>{arabic ? "أوضح." : "way forward."}</em></h1><p className="services-hero__lead">{arabic ? "نوظّف خبرتنا الرقمية عشان نساعد فريقك يوصل لهدفه بخطوات واضحة." : "Capability-led digital work for teams ready to move with intention."}</p><Link to="#services-list" className="services-hero__link">{arabic ? "تصفّح خدماتنا" : "EXPLORE THE INDEX"} <span>↓</span></Link></div>
      <div className="services-hero__index" id="services-list"><div className="services-hero__index-label"><span>{arabic ? "خدماتنا" : "THE SYSTEM"}</span><span>{arabic ? "أربع خدمات" : "04 CAPABILITIES"}</span></div>{services.map(([id, title, description, deliverables], index) => { const open = () => setSelectedService({ id, title, description, deliverables, index }); return <article className={`services-hero__service service-${id}`} key={id} role="button" tabIndex="0" onClick={open} onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && open()}><div className="services-hero__service-copy"><span>0{index + 1}</span><h2>{title}</h2><p>{description}</p><button type="button" onClick={(event) => { event.stopPropagation(); open() }}>{arabic ? "شوف التفاصيل" : "Explore Service"} <span>↗</span></button></div></article> })}</div>
    </div>
    <footer className="services-hero__bottom"><span>{arabic ? "استراتيجية / تصميم / تقنية" : "STRATEGY / DESIGN / TECHNOLOGY"}</span><span>{arabic ? "هنا نعرّفك بخدماتنا." : "CAPABILITIES, NOT CASE STUDIES."}</span></footer>
    {selectedService && <div className="service-modal" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedService(null)}><div className="service-modal__panel" role="dialog" aria-modal="true" aria-labelledby="service-modal-title"><button className="service-modal__close" type="button" onClick={() => setSelectedService(null)} aria-label={arabic ? "أغلق تفاصيل الخدمة" : "Close service details"}>{arabic ? "إغلاق" : "close"}</button><span className="service-modal__number">0{selectedService.index + 1} {arabic ? "/ خدمة" : "/ SERVICE"}</span><p className="service-modal__eyebrow">{arabic ? "نبذة عن الخدمة" : "DIRECT SERVICE BRIEF"}</p><h2 id="service-modal-title">{selectedService.title}</h2><p className="service-modal__description">{selectedService.description}</p><div className="service-modal__deliverables">{selectedService.deliverables.map((item) => <span key={item}>{item}</span>)}</div><Link className="service-modal__cta" to={`/contact?service=${encodeURIComponent(selectedService.id)}`} onClick={() => setSelectedService(null)}>{arabic ? "ابدأ بهالخدمة" : "Start this service"} <span>↗</span></Link></div></div>}
  </section>
}
