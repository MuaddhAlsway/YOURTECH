import Link from '../LocalizedLink'
import { useLanguage } from '../../language'
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects'
import '../../styles/SelectedWork.css'

export default function SelectedWork() {
  const language = useLanguage()

  const [active, setActive] = useState(0);
  const start = useRef(null)
  const ar = language === 'ar';
  const current = projects[active]?.[language];
  if (!current) return null
  const total = String(projects.length).padStart(2, '0');
  const slots = [-2, -1, 0, 1, 2].map(
    (offset) => (active + offset + projects.length) % projects.length
  );
  const move = (direction) => setActive((value) => (value + direction + projects.length) % projects.length);
  const onTouchEnd = event => {
    const first = start.current
    if (!first) return
    const end = event.changedTouches[0]
    const dx = end.clientX - first.clientX
    if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - first.clientY))) move(Math.sign(dx) * (ar ? 1 : -1))
    start.current = null
  }
  return (
    <section className="selected-work selected-work--constellation" dir={ar ? 'rtl' : 'ltr'} aria-labelledby="selected-work-title">
      <div className="selected-work__constellation-shell">
        <header className="selected-work__constellation-header">
          <span>{ar ? "من أعمالنا" : "SELECTED WORK"}</span>
          <span>{ar ? "يورتيك / معرض رقمي" : "YOURTECH® / DIGITAL EXHIBITION"}</span>
        </header>

        <div className="selected-work__constellation-intro">
          <span className="selected-work__constellation-kicker">{ar ? "مشاريعنا" : "THE CREATIVE CONSTELLATION"}</span>
          <h2 id="selected-work-title">{ar ? "ما نكتفي بالبناء." : "WE DON'T JUST BUILD."}<em>{ar ? "نبدع فيه." : "WE CREATE."}</em></h2>
          <p>{ar ? "عدد المشاريع" : "Published projects"} · {projects.length}</p>
        </div>

        <div className="selected-work__constellation-stage" role="region" aria-label={ar ? 'معرض الأعمال المختارة' : 'Selected work gallery'} onTouchCancel={() => { start.current = null }} onTouchStart={e => { start.current = e.touches[0] }} onTouchEnd={onTouchEnd}>
          <div className="selected-work__orbit" />
          {slots.map((projectIndex, slot) => {
            const project = projects[projectIndex];
            const isActive = slot === 2;
            const Card = isActive ? Link : 'div';
            return (
              <Card to={isActive ? '/portfolio?project=' + project.id : undefined} key={slot + project.id} className={`selected-work__constellation-card selected-work__constellation-card--${slot} ${slot === 2 ? 'is-active' : ''}`} onClick={isActive ? undefined : () => setActive(projectIndex)} aria-label={isActive ? project.title : undefined} aria-hidden={!isActive}>
                <img loading="lazy" onLoad={(event) => event.currentTarget.classList.add('is-loaded')} src={project.image} alt="" />
                <span dir="ltr">{String(projectIndex + 1).padStart(2, '0')} / {total}</span>
                <strong lang="en" dir="ltr">{project.title}</strong>
              </Card>
            );
          })}
        </div>

        <div className="selected-work__constellation-info" aria-live="polite">
          <span className="selected-work__constellation-number">{String(active + 1).padStart(2, '0')}<small>/{total}</small></span>
          <div><span>{current.category}</span><h3 lang="en" dir="ltr">{projects[active].title}</h3><p>{current.tagline} {current.description}</p></div>
          <div className="selected-work__constellation-actions">
            <Link to={'/portfolio?project=' + projects[active].id}>
              {ar ? 'تفاصيل المشروع' : 'View project'} <ArrowUpRight size={17} />
            </Link>
            <button type="button" onClick={() => move(-1)} aria-label={ar ? 'المشروع السابق' : 'Previous project'}>
              {ar ? <ArrowRight /> : <ArrowLeft />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label={ar ? 'المشروع التالي' : 'Next project'}>
              {ar ? <ArrowLeft /> : <ArrowRight />}
            </button>
          </div>
        </div>

        <footer className="selected-work__constellation-footer"><div>{projects.map((project, index) => <button key={project.id} type="button" className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={project.title} />)}</div><Link to="/portfolio">{ar ? 'استكشف كل المشاريع' : 'Explore all projects'} <ArrowUpRight size={17} /></Link></footer>
      </div>
    </section>
  );
}
