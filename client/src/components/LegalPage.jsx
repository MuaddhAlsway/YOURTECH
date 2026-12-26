import Footer from './Footer'
import { Fingerprint, FileText } from 'lucide-react'
import Link from './LocalizedLink'
import { useLanguage } from '../language'
import '../styles/LegalPage.css'

export default function LegalPage({ type = 'privacy' }) {
  const arabic = useLanguage() === 'ar'
  const privacy = type === 'privacy'
  const Mark = privacy ? Fingerprint : FileText
  return <>
  <main className="legal-page"><div className="legal-page__top"><span>{arabic ? "يورتيك / معلومات قانونية" : "YOURTECH® / LEGAL"}</span><Link to="/">{arabic ? "→ ارجع للرئيسية" : "← Back home"}</Link></div><div className="legal-page__hero"><p>{privacy ? (arabic ? "الخصوصية / 001" : "PRIVACY / 001") : (arabic ? "الشروط / 002" : "TERMS / 002")}</p><h1>{privacy ? (arabic ? "سياسة الخصوصية" : "Privacy Policy") : (arabic ? "الشروط والأحكام" : "Terms & Conditions")}</h1><span>{arabic ? "آخر تحديث في نوفمبر 2026" : "Last updated: November 2026"}</span></div>
    <article className="legal-page__content">
      <div className="legal-page__intro">
        <div className="legal-page__seal" aria-hidden="true"><Mark strokeWidth={1.25} /></div>
        <p>{privacy ? (arabic ? "خصوصيتك تهمّنا. هنا نوضّح لك كيف نجمع معلوماتك في يورتيك ونستخدمها ونحميها إذا استخدمت موقعنا أو تواصلت معنا." : "Your privacy matters to us. This policy explains how YourTech collects, uses, and protects information when you use our website or contact our studio.") : (arabic ? "هذي شروط استخدام موقع يورتيك والتعامل مع الاستوديو." : "These terms set the ground rules for using the YourTech website and working with our studio.")}</p>
      </div>
      {(privacy ? [[(arabic ? "وش المعلومات اللي نجمعها؟" : "Information we collect"),(arabic ? "ممكن توصلنا معلومات تختار ترسلها بالبريد الإلكتروني أو نماذج التواصل أو استفسارات المشاريع. ونجمع معلومات تقنية أساسية عشان نحافظ على أمان الموقع وفائدته." : "We may receive information you choose to send through email, contact forms, or project enquiries. We also collect basic technical information needed to keep the website secure and useful.")],[(arabic ? "كيف نستخدم معلوماتك؟" : "How we use information"),(arabic ? "نستخدمها عشان نرد على استفساراتك ونطوّر خدماتنا ونتواصل معك بخصوص المشروع اللي طلبته. ما نبيع معلوماتك الشخصية." : "We use information to respond to enquiries, improve our services, and communicate about a requested project. We do not sell personal information.")],[(arabic ? "خدمات الجهات الخارجية" : "Third-party services"),(arabic ? "بعض أدوات الموقع ممكن تعالج بيانات تقنية محدودة عشان توفّر خدمات الاستضافة أو التحليلات أو التواصل." : "Some website tools may process limited technical data to provide hosting, analytics, or communication services.")] ] : [[(arabic ? "استخدام الموقع" : "Using this website"),(arabic ? "تقدر تتصفّح الموقع وتستفيد من معلوماته لأغراض شخصية أو تجارية. نرجو منك ما تنسخ محتواه أو تسيء استخدامه أو تحاول تعطّل المحتوى أو الأنظمة." : "You may browse and use this website for personal or business information. Please do not copy, misuse, or attempt to disrupt its content or systems.")],[(arabic ? "المشاريع والعروض" : "Projects and proposals"),(arabic ? "قبل نبدأ الشغل، نتفق معك كتابةً وبشكل مستقل على نطاق المشروع والجدول الزمني والرسوم والملكية والمسؤوليات." : "Project scope, timelines, fees, ownership, and responsibilities are agreed separately in writing before work begins.")],[(arabic ? "تواصل معنا" : "Contact"),(arabic ? "إذا عندك سؤال عن هالشروط، راسلنا على hello@yourtech.com." : "Questions about these terms can be sent to hello@yourtech.com.")]]).map(([title, body], index) => (
        <section key={title}>
          <span aria-hidden="true" dir="ltr">0{index + 1}</span>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
    </article>
  </main>
  <Footer />
  </>
}
