import { useState } from 'react'
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '../LocalizedLink'
import { useLanguage } from '../../language'
import heroPortrait from '../../assets/optimized/Hero010-desktop.webp'
import mobile from '../../assets/optimized/Hero010-mobile.webp'
import tablet from '../../assets/optimized/Hero010-tablet.webp'
import medium from '../../assets/optimized/Hero010-800.webp'
import second from '../../assets/optimized/Hero02.webp'
import third from '../../assets/optimized/Hero03.webp'
import '../../styles/Hero.css'

const portraits = [heroPortrait, second, third]

export default function Hero() {
  const ar = useLanguage() === 'ar'
  const [index, setIndex] = useState(0)
  const move = delta => setIndex(value => (value + delta + portraits.length) % portraits.length)
  return <section className="hero" id="home" aria-labelledby="hero-heading">
    <div className="hero__watermark" lang="en" dir="ltr" aria-hidden="true">YOURTECH</div>
    <div className="hero__content">
      <div className="hero__eyebrow">{ar ? 'يورتيك / الرياض' : 'YOURTECH / RIYADH'}</div>
      <h1 id="hero-heading">{ar ? 'نبني تجارب رقمية' : 'Digital experiences'}<br/><em>{ar ? 'تنمّي أعمالك.' : 'that grow your business.'}</em></h1>
      <p>{ar ? 'وكالة تقنية سعودية نصمّم ونطوّر المواقع والمتاجر الإلكترونية وتجارب المستخدم والأنظمة المخصّصة.' : 'A Saudi technology agency designing and building websites, online stores, user experiences and custom software.'}</p>
      <div className="hero__actions">
        <Link to="/contact" className="journey-button">{ar ? 'ابدأ مشروعك' : 'Start a project'} <ArrowUpRight size={18} /></Link>
        <Link to="/portfolio">{ar ? 'شاهد أعمالنا' : 'View our work'}</Link>
      </div>
    </div>
    <div className="hero__portrait-wrap">
      <img key={index} className="hero__portrait" src={portraits[index]} alt="" fetchPriority="high"
        srcSet={index === 0 ? `${mobile} 480w, ${medium} 800w, ${tablet} 960w, ${heroPortrait} 1440w` : undefined}
        sizes="(max-width: 760px) 98vw, 52vw" width="1301" height="1209" />
      <div className="hero__feature-controls" role="group" aria-label={ar ? 'صور الواجهة' : 'Hero slides'}>
        <button type="button" className="hero__step" aria-label={ar ? 'الشريحة السابقة' : 'Previous slide'} onClick={() => move(-1)}>
          {ar ? <ArrowRight/> : <ArrowLeft/>}
        </button>
        <button type="button" className="hero__step" aria-label={ar ? 'الشريحة التالية' : 'Next slide'} onClick={() => move(1)}>
          {ar ? <ArrowLeft/> : <ArrowRight/>}
        </button>
        <span className="hero__announcement" aria-live="polite" aria-atomic="true">
          {ar ? `الشريحة ${index + 1} من ${portraits.length}` : `Slide ${index + 1} of ${portraits.length}`}
        </span>
      </div>
    </div>
  </section>
}