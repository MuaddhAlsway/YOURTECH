import { useLanguage } from '../../language'
import '../../styles/about/WhoWeAre.css'
import '../../styles/about/WhoWeAreMagazine.css'
import '../../styles/about/WhoWeAreLayout.css'

function WhoWeAre() {
  const arabic = useLanguage() === 'ar'
  return <section className="who-we-are" aria-labelledby="who-we-are-title">
    <div className="who-we-are__grid" />
    <header className="who-we-are__header"><span>YOURTECH® / 002</span><span>{arabic ? "من حنّا" : "WHO WE ARE"}</span><span>{arabic ? "الرياض — 24°38′ شمالًا" : "RIYADH — 24°38′N"}</span></header>
    <div className="who-we-are__stage">
      <aside className="who-we-are__rail"><span>{arabic ? "عن الاستوديو" : "ABOUT THE STUDIO"}</span><b>{arabic ? "انزل واكتشف أكثر ↓" : "SCROLL TO EXPLORE ↓"}</b></aside>
      <div className="who-we-are__copy"><p className="who-we-are__kicker">{arabic ? "استوديو للثقافة الرقمية" : "A DIGITAL CULTURE STUDIO"}</p><h2 id="who-we-are-title">{arabic ? "نخلّي" : "We make"}<br /><em>{arabic ? "اللي تتخيّله" : "the unseen"}</em><br />{arabic ? "قدّامك." : "visible."}</h2><p className="who-we-are__lead">{arabic ? "حنّا فريق صغير بخبرات متنوّعة، نحوّل الأفكار الطموحة لهويّات ومنتجات ومساحات الناس تحب تزورها." : "A small, sharp team turning ambitious ideas into identities, products, and places people want to enter."}</p><div className="who-we-are__manifesto"><span>{arabic ? "01 / نفكّر بعمق" : "01 / THINK DEEP"}</span><span>{arabic ? "02 / نوضّح الفكرة" : "02 / MAKE CLEAR"}</span><span>{arabic ? "03 / نلهم الناس" : "03 / MOVE PEOPLE"}</span></div></div>
      <div className="who-we-are__note"><span>{arabic ? "باختصار" : "THE SHORT VERSION"}</span><p>{arabic ? "الخطة تشعل الفكرة." : "Strategy is the spark."}<br />{arabic ? "والتصميم يعطيها شكل." : "Design gives it a body."}<br />{arabic ? "والتقنية تحرّكها." : "Technology lets it move."}</p><b>✳</b></div>
    </div>
    <footer className="who-we-are__footer"><span>{arabic ? "استراتيجية / هوية / منتج / هندسة" : "STRATEGY / IDENTITY / PRODUCT / ENGINEERING"}</span><span>{arabic ? "يورتيك — دايم نتقدّم" : "YOURTECH® — BUILT TO MOVE"}</span></footer>
  </section>
}

export default WhoWeAre
