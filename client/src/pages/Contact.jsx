import Link from '../components/LocalizedLink'
import { useLanguage } from '../language'
import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import '../styles/Contact.css'
import '../styles/ContactForm.css'
import '../styles/ContactSelection.css'

const serviceOptions = ['Build a new website', 'Improve my current website', 'Web Development', 'UI/UX Design', 'E-commerce', 'SaaS & Software', 'I’m not sure yet']
const serviceLabels = { 'web-development': 'Web Development', 'ui-ux-design': 'UI/UX Design', ecommerce: 'E-commerce', 'saas-software': 'SaaS & Software' }

export default function Contact() {
  const arabic = useLanguage() === 'ar'
  const optionsAr = ['أبي موقع جديد', 'أبي أطوّر موقعي', 'تطوير المواقع', 'تصميم تجربة المستخدم وواجهاته', 'التجارة الإلكترونية', 'البرمجيات السحابية والتطبيقات', 'للحين ما قرّرت']
  const label = value => arabic ? optionsAr[serviceOptions.indexOf(value)] : value
  const [searchParams] = useSearchParams()
  const selectedFromService = serviceLabels[searchParams.get('service')] || ''
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(false)
  const [service, setService] = useState(selectedFromService)
  const [showSelection, setShowSelection] = useState(Boolean(selectedFromService))
  return <><main className="contact-page"><header className="contact-page__top"><span>{arabic ? "يورتيك / تواصل معنا" : "YOURTECH® / CONTACT"}</span><Link to="/">{arabic ? "→ ارجع للرئيسية" : "← Back home"}</Link></header><div className="contact-page__layout"><div className="contact-page__intro"><p>{arabic ? "خلّنا نبدأ سوا" : "LET’S MAKE A START"}</p><h1>{arabic ? <>وش في <em>بالك؟</em></> : <>Bring us<br /><em>the question.</em></>}</h1><div className="contact-page__details"><span>{arabic ? "الرياض / السعودية" : "Riyadh / Saudi Arabia"}</span><a href="mailto:hello@yourtech.com">hello@yourtech.com</a><span>{arabic ? "الأحد إلى الخميس من 09:00 إلى 18:00" : "Sunday — Thursday / 09:00 — 18:00"}</span></div></div><form className="contact-page__form" onSubmit={(event) => { event.preventDefault(); if (service) setSent(true) }}><label>{arabic ? "اسمك" : "Your name"}<input required dir="auto" name="name" placeholder={arabic ? "وش تحب نناديك؟" : "How should we call you?"} /></label><label>{arabic ? "بريدك الإلكتروني" : "Email address"}<input required type="email" dir="ltr" name="email" placeholder="you@company.com" /></label><label className="contact-service-field">{arabic ? "وش تحتاج؟" : "What do you need?"}<button className={`contact-service-select${service ? ' has-value' : ''}`} type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{service ? label(service) : arabic ? 'اختر الخدمة' : 'Select a direction'}<ChevronDown size={16} /></button>{open && <span className="contact-service-menu">{serviceOptions.map((option) => <button type="button" key={option} onClick={() => { setService(option); setOpen(false) }}>{label(option)}</button>)}</span>}</label><input type="hidden" name="service" value={service} /><label>{arabic ? "علّمنا أكثر" : "Tell us more"}<textarea dir="auto" required name="message" rows="4" placeholder={arabic ? "وش أول شي جا في بالك؟" : "Tell us the first thing on your mind."} /></label><button type="submit">{sent ? (arabic ? "رسالتك جاهزة، يعطيك العافية" : "Message ready — thank you") : (arabic ? "أرسل رسالتك" : "Send the signal")} <ArrowUpRight size={18} /></button>{sent && <p className="contact-page__success">{arabic ? "يعطيك العافية، بنرد عليك على البريد اللي كتبته." : "Thanks. We’ll get back to you at the email you provided."}</p>}</form></div><footer className="contact-page__footer"><span>YOURTECH® / 006</span><span>{arabic ? "استراتيجية / تصميم / تقنية" : "STRATEGY / DESIGN / TECHNOLOGY"}</span></footer></main>{showSelection && <div className="contact-selection" role="presentation"><div className="contact-selection__panel" role="dialog" aria-modal="true"><span>{arabic ? "يورتيك / اخترت الخدمة" : "YOURTECH® / SERVICE SELECTED"}</span><h2>{label(selectedFromService)}</h2><p>{arabic ? "حدّدنا لك هالخدمة في النموذج. كمّل وعلّمنا عن مشروعك." : "This service is selected in your form. Continue below to tell us about your project."}</p><button type="button" onClick={() => setShowSelection(false)}>{arabic ? "كمّل النموذج" : "Continue to form"} <ArrowUpRight size={17} /></button></div></div>}<Footer /></>
}
