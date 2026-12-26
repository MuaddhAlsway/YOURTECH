import { record } from '../metrics'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Copy } from 'lucide-react'
import { useLanguage } from '../language'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { validateRequest, extras } from '../data/request'
import Footer from '../components/Footer'
import Link from '../components/LocalizedLink'
import '../styles/Contact.css'

// Enable only after replacing the unconfigured API and verifying delivery.
const deliveryEnabled = import.meta.env.VITE_CONTACT_ENABLED === 'true'

function makeRoomBelow(event) {
  if (event.type === 'keydown' && !['Enter', ' ', 'ArrowDown', 'ArrowUp', 'F4'].includes(event.key)) return
  const field = event.currentTarget
  const needed = Math.min(320, window.innerHeight * 0.45) + 16
  const offset = field.getBoundingClientRect().bottom + needed - window.innerHeight
  if (offset > 0) window.scrollBy({ top: Math.ceil(offset), behavior: 'instant' })
}

export default function Contact() {
  const lang = useLanguage()
  const ar = lang === 'ar'
  const [params] = useSearchParams()
  const project = projects.find(p => p.id === params.get('project'))
  const options = [...services.map(s => [s.id, s[lang].title]), ...extras.map(s => [s.id, s[lang]])]
  const initial = options.find(([id]) => id === params.get('service'))?.[0] || ''
  const started = useRef(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const previous = useRef(null)
  const messages = ar ? {
    name:'اكتب اسمك.', email:'اكتب بريد إلكتروني صحيح مثل name@example.com.',
    service:'اختر خدمة أو اطلب استشارة.', message:'اكتب نبذة عن مشروعك.',
    copied:'نسخنا تفاصيل طلبك. ما تم إرسال أي بيانات.', copyFailed:'ما قدرنا ننسخ التفاصيل. تقدر تنسخها يدويًا.',
    sending:'جاري إرسال طلبك…', success:'استلمنا طلبك، يعطيك العافية.',
    failed:'ما قدرنا نؤكّد الإرسال. جرّب مرّة ثانية أو راسلنا بالبريد.'
  } : {
    name:'Enter your name.', email:'Enter a valid email such as name@example.com.',
    service:'Select a service or request a consultation.', message:'Tell us about your project.',
    copied:'Details copied. Nothing was sent.', copyFailed:'Copy unavailable. You can copy the details manually.',
    sending:'Sending your request…', success:'Your request was accepted. Thank you.',
    failed:'We could not confirm delivery. Try again or email us directly.'
  }
  const fields = [
    ['name', ar ? 'اسمك' : 'Name'], ['email', ar ? 'بريدك الإلكتروني' : 'Email'],
    ['service', ar ? 'وش تحتاج؟' : 'Service'], ['message', ar ? 'تفاصيل المشروع' : 'Project details']
  ]

  function startRequest() {
    if (!started.current) {
      record('form_start', 'contact')
      started.current = true
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current || status === 'success') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const invalid = validateRequest(data)
    setErrors(invalid)
    const first = Object.keys(invalid)[0]
    if (first) {
      form.elements.namedItem(first).focus()
      return
    }
    if (!deliveryEnabled) {
      const label = options.find(([id]) => id === data.service)[1]
      try {
        await navigator.clipboard.writeText([data.name, data.email, label, data.message].join('\n'))
        setStatus('copied')
      } catch {
        setStatus('copyFailed')
      }
      return
    }
    pending.current = true
    setStatus('sending')
    try {
      const payload = JSON.stringify(data)
      if (previous.current?.payload !== payload) previous.current = {payload, id: crypto.randomUUID()}
      const response = await fetch('/api/contact', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data, requestId:previous.current.id}),
        signal:AbortSignal.timeout(18000)
      })
      if (!response.ok || (await response.json()).accepted !== true) throw Error('Unconfirmed request')
      record('request_accepted', 'contact')
      setStatus('success')
    } catch {
      setStatus('failed')
    } finally {
      pending.current = false
    }
  }

  return <><section className="contact-page">
    <header>
      <h1>{ar ? <>وش في <em>بــــــــــــــــالك؟</em></> : <>Tell us about <em>your project.</em></>}</h1>
      <p>{ar ? 'احكِ لنا عن مشروعك، وفريقنا بيساعدك تحدّد الحل التقني المناسب والخطوات الجاية.' : 'Tell us what you have in mind. We’ll help you choose a technical approach and plan the next steps.'}</p>
      <a href="mailto:hello@yourtech.com">hello@yourtech.com</a>
      <p>{ar ? 'الرياض، السعودية · الأحد إلى الخميس' : 'Riyadh, Saudi Arabia · Sunday to Thursday'}<br/><bdi dir="ltr">09:00 – 18:00</bdi></p>
    </header>
    <form aria-labelledby="request-heading" onChange={startRequest} noValidate onSubmit={submit} aria-busy={status === 'sending'}>
      <h2 id="request-heading">{ar ? 'خلّنا نعرف أكثر عن مشروعك' : 'Tell us more about your project'}</h2>
      <small>{ar ? 'كل الحقول مطلوبة' : 'All fields required'}</small>
      {fields.map(([name,title]) => {
        const attrs = {id:'project-'+name, name, required:true, 'aria-invalid':!!errors[name],
          'aria-describedby':errors[name] ? name+'-error' : undefined,
          onChange:()=>{setErrors(old=>({...old,[name]:false})); if (status !== 'sending') setStatus('idle')},
          disabled:status==='sending'}
        return <div key={name}>
          <label htmlFor={attrs.id}>{title}</label>
          {name==='service' ? <select {...attrs} defaultValue={initial} onPointerDown={makeRoomBelow} onKeyDown={makeRoomBelow}>
            <option value="">{ar ? 'اختر الخدمة' : 'Select a service'}</option>
            {options.map(([key,text])=><option key={key} value={key}>{text}</option>)}
          </select> : name==='message' ?
            <textarea {...attrs} dir="auto" rows={4} maxLength={4000} defaultValue={project ? (ar ? 'أبي مشروع مشابه لـ ' : 'I would like a project similar to ') + project.title : ''}/> :
            <input {...attrs} type={name==='email'?'email':'text'} autoComplete={name} maxLength={name==='email'?254:100} dir={name==='email'?'ltr':'auto'}/>}
          {errors[name] && <small role="alert" id={name+'-error'}>{messages[name]}</small>}
        </div>
      })}
      <Link to="/privacy-policy">{ar ? 'سياسة الخصوصية' : 'Privacy policy'}</Link>
      <button type="submit" disabled={!deliveryEnabled || status==='sending' || status==='success'} aria-describedby={deliveryEnabled ? undefined : 'delivery-note'}>
        {ar ? 'أرسل طلبي' : 'Send My Request'} <ArrowUpRight size={18} aria-hidden="true"/>
      </button>
      {!deliveryEnabled && <div className="request-alternative">
        <span id="delivery-note">{ar ? 'الإرسال قريبًا' : 'Sending coming soon'}</span>
        <button type="button" onClick={event => event.currentTarget.form.requestSubmit()}>
          {ar ? 'نسخ التفاصيل' : 'Copy details'} <Copy size={15} aria-hidden="true"/>
        </button>
      </div>}
      <div role="status">{messages[status]} {status === 'failed' && <a href="mailto:hello@yourtech.com">hello@yourtech.com</a>}</div>
    </form>
  </section><Footer/></>
}