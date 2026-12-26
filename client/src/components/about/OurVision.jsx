import { useLanguage } from '../../language'
import '../../styles/about/OurVision.css'

function OurVision() {
  const arabic = useLanguage() === 'ar'
  return <section className="our-vision" aria-labelledby="vision-title">
    <div className="our-vision__page">
      <header className="our-vision__masthead"><span>YOURTECH®</span><span>{arabic ? "عدد المستقبل — 004" : "THE FUTURE ISSUE — 004"}</span><span>{arabic ? "الرياض / 2026" : "RIYADH / 2026"}</span></header>
      <div className="our-vision__layout">
        <aside className="our-vision__folio"><b>04</b><span>{arabic ? "نظرتنا" : "OUR"}<br />{arabic ? "لبكرة" : "VISION"}</span><i>↘</i></aside>
        <div className="our-vision__cover"><p>{arabic ? "العدد" : "THE NEXT"}<br />{arabic ? "الجاي." : "ISSUE."}</p><strong>{arabic ? "رؤيتنا" : "VISION"}</strong><div><span>{arabic ? "المجلّد الأول" : "VOL. 01"}</span><span>2026</span></div></div>
        <div className="our-vision__article"><p className="our-vision__kicker">{arabic ? "وش بعد؟" : "THE NEXT HORIZON"}</p><h2 id="vision-title">{arabic ? "نبني" : "Build for"}<br /><em>{arabic ? "لبكرة." : "what's next."}</em></h2><p className="our-vision__intro">{arabic ? "نخلّي اللي تتخيّله لبكرة ممكن اليوم." : "Make the future feel possible."}</p><div className="our-vision__principles"><span><b>01</b>{arabic ? "الناس أولًا." : "Human first."}</span><span><b>02</b>{arabic ? "الوضوح من البداية." : "Clear by design."}</span><span><b>03</b>{arabic ? "جاهز للتطوّر." : "Made to move."}</span></div></div>
      </div>
      <footer className="our-vision__footer"><span>{arabic ? "رؤية / توجّه / فرص" : "VISION / DIRECTION / POSSIBILITY"}</span><span>{arabic ? "اقلب الصفحة ↖" : "TURN THE PAGE ↗"}</span><span>{arabic ? "يورتيك — جاهزين للي جاي" : "YOURTECH® — BUILT FOR WHAT'S NEXT"}</span></footer>
    </div>
  </section>
}

export default OurVision
