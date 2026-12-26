import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../language'
import { projects } from '../data/projects'
import { services } from '../data/services'
import Link from '../components/LocalizedLink'
import Footer from '../components/Footer'
import '../styles/Portfolio.css'

export default function Portfolio() {
  const lang = useLanguage()
  const ar = lang === 'ar'
  const [params, setParams] = useSearchParams()
  const filter = services.find(s => s.id === params.get('type'))
  const list = projects.filter(p => !filter || p.service === filter.id)
  const current = projects.find(p => p.id === params.get('project'))
  const typeName = p => services.find(s => s.id === p.service)[lang].title

  return <>
    <section className="folio">
      {current ? <>
        <Link className="folio-back" to={'/portfolio' + (filter ? '?type=' + filter.id : '')}>{ar ? 'كل المشاريع' : 'All projects'}</Link>
        <h1 lang="en" dir="ltr">{current.title}</h1>
        <p>{typeName(current)} · {current[lang].category}</p>
        <div className="folio-case">
          <div className="folio-views">
            <img src={current.image} alt={current.title} />
            <img src={'/work/' + current.id + '.jpg'} alt={(ar ? 'واجهة الجوال ' : 'Mobile view of ') + current.title} />
          </div>
          <article>
            {current.demo && <small>{ar ? 'مشروع تجريبي' : 'Experimental project'}</small>}
            <h2>{ar ? 'التحدّي' : 'Challenge'}</h2>
            <p>{current.challenge[lang]}</p>
            <h2>{ar ? 'الحل' : 'Solution'}</h2>
            <p>{current[lang].description}</p>
            <Link className="journey-button" to={'/contact?service=' + current.service + '&project=' + current.id}>{ar ? 'اطلب مشروعًا مشابهًا' : 'Request a similar project'} <ArrowUpRight /></Link>
            <a href={current.url} target="_blank" rel="noopener noreferrer">{ar ? 'افتح الموقع الخارجي' : 'Open external website'} ↗</a>
          </article>
        </div>
      </> : <>
        <div className="folio-title"><h1>{ar ? 'أعمالنا' : 'Our work'}</h1><span aria-live="polite">{ar ? 'عدد المشاريع' : 'Projects'} · {list.length}</span></div>
        <div className="folio-tabs">
          <button aria-pressed={!filter} onClick={() => setParams({})}>{ar ? 'الكل' : 'All'}</button>
          {services.map(s => <button key={s.id} aria-pressed={filter === s} onClick={() => setParams({type:s.id})}>{s[lang].title}</button>)}
        </div>
        <div className="folio-grid">{list.map((p,i) =>
          <Link key={p.id} to={'/portfolio?project=' + p.id + (filter ? '&type=' + filter.id : '')}>
            <div><img loading={i < 2 ? 'eager' : 'lazy'} className="is-loaded" src={p.image} alt="" /></div>
            <h2><bdi lang="en" dir="ltr">{p.title}</bdi><ArrowUpRight /></h2>
            <p>{typeName(p)} · {p[lang].category}{p.demo && (ar ? ' · تجريبي' : ' · Experimental')}</p>
          </Link>)}</div>
      </>}
    </section>
    <Footer />
  </>
}
