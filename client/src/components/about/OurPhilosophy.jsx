import { useLanguage } from '../../language'
import '../../styles/about/OurPhilosophy.css'

function OurPhilosophy() {
  const arabic = useLanguage() === 'ar'
  const principles = [
    ['01', (arabic ? "خلّك فضولي" : "Stay curious"), (arabic ? "كل شغلنا يبدأ بسؤال." : "Questions are our raw material.")],
    ['02', (arabic ? "خلّها واضحة" : "Make meaning"), (arabic ? "الوضوح دايم أهم من الزخرفة." : "Clarity beats decoration every time.")],
    ['03', (arabic ? "اترك أثر" : "Leave a trace"), (arabic ? "الشغل الزين يستمر أثره بعد الإطلاق." : "The best work keeps moving after launch.")],
  ]

  return (
    <section className="our-philosophy" aria-labelledby="philosophy-title">
      <div className="our-philosophy__folio">{arabic ? "من ملاحظاتنا / 003" : "FIELD NOTES / 003"} <span>{arabic ? "فلسفتنا" : "OUR PHILOSOPHY"}</span> YOURTECH®</div>
      <div className="our-philosophy__composition">
        <div className="our-philosophy__index" aria-hidden="true"><b>03</b><span>{arabic ? "وش" : "OUR"}<br />{arabic ? "يهمّنا؟" : "PHILOSOPHY"}</span><i>↘</i></div>
        <div className="our-philosophy__statement"><p className="our-philosophy__eyebrow">{arabic ? "كيف نشتغل" : "THE WAY WE WORK"}</p><h2 id="philosophy-title">{arabic ? "خلّ لشغلك" : "Make it"}<br /><em>{arabic ? "أثر." : "matter."}</em></h2><p className="our-philosophy__quote">{arabic ? "«التصميم الحلو يلفت النظر." : "“Good design gets attention."}<br />{arabic ? "والتوجيه الصح يوصّله لهدفه»." : "Great direction gives it somewhere to go.”"}</p><span className="our-philosophy__signature">{arabic ? "— استوديو يورتيك" : "— YOURTECH STUDIO"}</span></div>
        <div className="our-philosophy__principles">{principles.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><b>↗</b></article>)}</div>
      </div>
      <div className="our-philosophy__footer"><span>{arabic ? "الخطة قبل الشكل" : "STRATEGY BEFORE STYLE"}</span><span>{arabic ? "الناس قبل المنصّات" : "PEOPLE BEFORE PLATFORMS"}</span><span>{arabic ? "التقدّم قبل الكمال" : "PROGRESS BEFORE PERFECTION"}</span></div>
    </section>
  )
}

export default OurPhilosophy
