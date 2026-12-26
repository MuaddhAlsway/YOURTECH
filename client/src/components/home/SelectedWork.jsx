import { useLanguage } from '../../language'
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import fashionImage from '../../assets/projects/optimized/Fashion.webp';
import tableImage from '../../assets/projects/optimized/TheTable.webp';
import mustangImage from '../../assets/projects/optimized/MustangGarage.webp';
import trqImage from '../../assets/projects/optimized/TRQSTUDIOCOVER.webp';
import lakumImage from '../../assets/projects/optimized/lakumCover.webp';
import tdImage from '../../assets/projects/td.jpeg';
import authorImage from '../../assets/projects/optimized/Authur.webp';
import muImage from '../../assets/projects/optimized/MUcommarance.webp';
import '../../styles/SelectedWork.css';

const projectLibrary = [
  { id: 'fashion', title: 'FASHION', image: fashionImage, url: 'https://fashion-clientsiding-ten.vercel.app/', en: { category: 'E-COMMERCE / DIGITAL EXPERIENCE', tagline: 'Commerce meets editorial.', description: 'A full-stack fashion commerce platform combining shopping, storytelling, and digital operations.' }, ar: { category: 'التجارة الإلكترونية / التجارب الرقمية', tagline: 'حيث تلتقي التجارة بالإبداع.', description: 'منصة تجارة إلكترونية متكاملة تجمع بين التسوق والمحتوى والعمليات الرقمية.' } },
  { id: 'table', title: 'THE TABLE', image: tableImage, url: 'https://the-table-khaki.vercel.app/', en: { category: 'HOSPITALITY / DIGITAL ORDERING', tagline: 'A new way to dine.', description: 'A digital restaurant experience for menus, ordering, reservations, and connected operations.' }, ar: { category: 'الضيافة / الطلب الرقمي', tagline: 'طريقة جديدة للطعام.', description: 'تجربة مطعم رقمية تشمل القائمة والطلب والحجز والعمليات المتصلة.' } },
  { id: 'mustang', title: 'MUSTANG GARAGE', image: mustangImage, url: 'https://mustange-era.vercel.app/', en: { category: 'AUTOMOTIVE / DIGITAL EXPERIENCE', tagline: 'Engineered for the extraordinary.', description: 'An immersive automotive platform for rare cars, editorial stories, and premium digital experiences.' }, ar: { category: 'السيارات / التجارب الرقمية', tagline: 'صُمم لعشاق التميز.', description: 'منصة سيارات غامرة للسيارات النادرة والقصص التحريرية والتجارب الرقمية المميزة.' } },
  { id: 'trq', title: 'TRQ STUDIO', image: trqImage, url: 'https://trqstudio.com/', en: { category: 'INTERIOR DESIGN', tagline: 'Spaces with a point of view.', description: 'An elegant platform for interior projects and design services.' }, ar: { category: 'التصميم الداخلي', tagline: 'مساحات برؤية واضحة.', description: 'منصة أنيقة لمشاريع وخدمات التصميم الداخلي.' } },
  { id: 'lakum', title: 'LAKUM ARTSPACE', image: lakumImage, url: 'https://lakumartspace.com/', en: { category: 'ARTS / CULTURE', tagline: 'Culture made discoverable.', description: 'A platform for exhibitions, events, and artistic content.' }, ar: { category: 'الفنون / الثقافة', tagline: 'ثقافة يسهل اكتشافها.', description: 'منصة للمعارض والفعاليات والمحتوى الفني.' } },
  { id: 'td', title: 'TD LOGISTICS', image: tdImage, url: 'https://tdlogistics.co/', en: { category: 'LOGISTICS', tagline: 'Movement, made clear.', description: 'A digital platform for logistics services and customer enquiries.' }, ar: { category: 'الخدمات اللوجستية', tagline: 'حركة أكثر وضوحاً.', description: 'منصة رقمية للخدمات اللوجستية وطلبات العملاء.' } },
  { id: 'author', title: 'AUTHOR FSK', image: authorImage, url: 'https://authorfsk.com/', en: { category: 'EDITORIAL / PERSONAL BRAND', tagline: 'A personal world in words.', description: 'A personal website for writing, books, and literary identity.' }, ar: { category: 'تحرير / هوية شخصية', tagline: 'عالم شخصي من الكلمات.', description: 'موقع شخصي للكتابة والمؤلفات والهوية الأدبية.' } },
  { id: 'mu', title: 'MU', image: muImage, url: 'https://mu-commerce-frontend.pages.dev/', en: { category: 'DIGITAL EXPERIENCE', tagline: 'A new visual language.', description: 'An experimental digital experience from the YourTech archive.' }, ar: { category: 'تجربة رقمية', tagline: 'لغة بصرية جديدة.', description: 'تجربة رقمية تجريبية من أرشيف يورتيك.' } },
];

const projects = [
  projectLibrary[3],
  projectLibrary[0],
  projectLibrary[2],
  projectLibrary[1],
  projectLibrary[5],
  projectLibrary[4],
  projectLibrary[7],
  projectLibrary[6],
];

export default function SelectedWork() {
  const language = useLanguage()
  const arabic = language === 'ar'
  const [active, setActive] = useState(2);
  const wheelLock = useRef(false);
  const ar = language === 'ar';
  const current = projects[active][language];
  const total = String(projects.length).padStart(2, '0');
  const slots = [-2, -1, 0, 1, 2].map(
    (offset) => (active + offset + projects.length) % projects.length
  );
  const move = (direction) => setActive((value) => (value + direction + projects.length) % projects.length);
  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) < 18 || wheelLock.current) return;
    event.preventDefault();
    wheelLock.current = true;
    move(event.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => { wheelLock.current = false; }, 700);
  };



  return (
    <section className="selected-work selected-work--constellation" dir={ar ? 'rtl' : 'ltr'} aria-labelledby="selected-work-title">
      <div className="selected-work__constellation-shell">
        <header className="selected-work__constellation-header">
          <span>{arabic ? "06 / مختارات من شغلنا" : "06 / SELECTED WORK"}</span>
          <span>{arabic ? "يورتيك / معرض رقمي" : "YOURTECH® / DIGITAL EXHIBITION"}</span>
        </header>

        <div className="selected-work__constellation-intro">
          <span className="selected-work__constellation-kicker">{arabic ? "مشاريعنا" : "THE CREATIVE CONSTELLATION"}</span>
          <h2 id="selected-work-title">{arabic ? "ما نكتفي بالبناء." : "WE DON'T JUST BUILD."}<em>{arabic ? "نبدع فيه." : "WE CREATE."}</em></h2>
          <p>{ar ? 'ثلاثة مشاريع. تجربة واحدة تجمع التصميم والهندسة والتأثير.' : 'Three projects. One connected universe of design, engineering, and impact.'}</p>
        </div>

        <div className="selected-work__constellation-stage" role="region" aria-label={ar ? 'معرض الأعمال المختارة' : 'Selected work gallery'} onWheel={handleWheel}>
          <div className="selected-work__orbit" />
          {slots.map((projectIndex, slot) => {
            const project = projects[projectIndex];
            const isActive = projectIndex === active;
            const Card = isActive ? 'button' : 'div';
            return (
              <Card type={isActive ? 'button' : undefined} key={project.id} className={`selected-work__constellation-card selected-work__constellation-card--${slot} ${slot === 2 ? 'is-active' : ''}`} onClick={isActive ? undefined : () => setActive(projectIndex)} aria-label={isActive ? project.title : undefined} aria-hidden={!isActive}>
                <img loading="lazy" onLoad={(event) => event.currentTarget.classList.add('is-loaded')} src={project.image} alt="" />
                <span>{String(projectIndex + 1).padStart(2, '0')} / {total}</span>
                <strong lang="en" dir="ltr">{project.title}</strong>
              </Card>
            );
          })}
        </div>

        <div className="selected-work__constellation-info" aria-live="polite">
          <span className="selected-work__constellation-number">{String(active + 1).padStart(2, '0')}<small>/{total}</small></span>
          <div><span>{current.category}</span><h3 lang="en" dir="ltr">{projects[active].title}</h3><p>{current.tagline} {current.description}</p></div>
          <div className="selected-work__constellation-actions">
            <a href={projects[active].url} target="_blank" rel="noopener noreferrer">
              {ar ? 'زيارة المشروع' : 'View project'} <ArrowUpRight size={17} />
            </a>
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
