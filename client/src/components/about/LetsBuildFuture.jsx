import Link from '../LocalizedLink'
import { useLanguage } from '../../language'
import { ArrowUpRight } from 'lucide-react'
import '../../styles/about/LetsBuildFuture.css'
import '../../styles/about/LetsBuildFutureTheme.css'

function LetsBuildFuture() {
  const arabic = useLanguage() === 'ar'
  return <section className="lets-build-future" aria-labelledby="future-title">
    <div className="lets-build-future__backprint" lang="en" dir="ltr" aria-hidden="true">NEXT<br />NEXT<br />NEXT</div>
    <div className="lets-build-future__top"><span>YOURTECH® / 005</span><span>{arabic ? "الغلاف الخلفي" : "THE BACK COVER"}</span><span>{arabic ? "من الرياض للعالم" : "RIYADH → WORLD"}</span></div>
    <div className="lets-build-future__content">
      <p className="lets-build-future__kicker">{arabic ? "الفكرة الحلوة ما تنتظر" : "A GOOD IDEA SHOULD NOT WAIT"}</p>
      <h2 id="future-title">{arabic ? "خلّنا نرسم" : "Shape what’s"}<br /><em>{arabic ? "اللي جاي." : "next."}</em></h2>
      <Link className="lets-build-future__button" to="/contact"><span>{arabic ? "ابدأ مشروعك" : "Start a project"}</span><b><ArrowUpRight size={25} /></b></Link>
    </div>
    <div className="lets-build-future__orbit" aria-hidden="true"><span>{arabic ? "فكرتك" : "YOUR IDEA"}</span><i>✳</i></div>
    <footer className="lets-build-future__footer"><span>{arabic ? "استراتيجية / تصميم / تقنية" : "STRATEGY / DESIGN / TECHNOLOGY"}</span><span>HELLO@YOURTECH.COM</span></footer>
  </section>
}

export default LetsBuildFuture
