import { useSearchParams } from 'react-router-dom'
import Link from '../LocalizedLink'
import { useLanguage } from '../../language'
import { services } from '../../data/services'
import { projects } from '../../data/projects'
import { ArrowUpRight, Plus, Check } from 'lucide-react'

export default function ServicesHero() {
  const lang = useLanguage()
  const ar = lang === 'ar'
  const [params] = useSearchParams()
  const choice = services.find(s => s.id === params.get('service'))
  const item = choice?.[lang]
  const project = projects.find(p => p.id === choice?.example)
  return <section className={item ? "guide service-sheet" : "guide"}>
    <div className="guide-intro">
      {item && <span className="sheet-index" aria-hidden="true">{choice.number}</span>}
      <small>YOURTECH® / {ar ? 'دليل الخدمات' : 'SERVICE GUIDE'}</small>
      <h1>{item ? item.title : ar ? 'وش نقدر نبني لك؟' : 'What can we build for you?'}</h1>
      {item && <><p>{item.description}</p>
        <div className="sheet-actions">
        <Link className="journey-button" to={'/contact?service=' + choice.id}>{ar ? 'اطلب الخدمة' : 'Request this service'} <ArrowUpRight /></Link>
        <Link to="/services">{ar ? 'كل الخدمات' : 'All services'}</Link></div></>}
    </div>
    {item ? <article>
      <section>
        <h2>{ar ? 'لمين تناسب؟' : 'Who it’s for'}</h2>
        <p>{item.audience}</p>
      </section>
      <section>
        <h2>{ar ? 'وش المشكلة اللي نحلها؟' : 'The problem'}</h2>
        <p>{item.problem}</p>
      </section>
      <section>
        <h2>{ar ? 'وش تستلم؟' : 'Deliverables'}</h2>
        <ul>{item.outputs.map(output => <li key={output}><Check size={17} />{output}</li>)}</ul>
      </section>
      <section>
        <h2>{ar ? 'خطواتنا والمدة' : 'Process and timing'}</h2>
        <p>{ar ? 'نفهم احتياجك، نراجع معك النموذج، ننفّذ ونختبر قبل التسليم. نحدّد المدة بعد ما نتفق على نطاق العمل والربط المطلوب.' : 'We define the scope, review a prototype with you, implement and test. Timing depends on scope and integrations.'}</p>
      </section>
      {project && <Link className="guide-project" to={'/portfolio?project=' + project.id}>
        <img src={project.image} loading="lazy" alt="" />
        <span>{ar ? 'مثال من أعمالنا' : 'Related work'}<bdi>{project.title}</bdi></span>
        <ArrowUpRight />
      </Link>}
      <details><summary>{item.question}<Plus /></summary><p>{item.answer}</p></details>
    </article> : <div className="guide-list">
      {services.map(s => <Link key={s.id} to={'/services?service=' + s.id}>
        <span>{s.number}</span>
        <div><section>
        <h2>{s[lang].title}</h2>
        <p>{s[lang].description}</p>
      </section><b>{ar ? 'استكشف الخدمة' : 'Explore service'} <ArrowUpRight size={17}/></b></div>
      </Link>)}
    </div>}
  </section>
}
