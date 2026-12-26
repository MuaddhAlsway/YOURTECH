import '../styles/FAQ.css'
import { useLanguage } from '../language'

export default function FAQ() {
  const ar = useLanguage() === 'ar'
  const questions = ar ? [
    ['كم ياخذ المشروع؟','يعتمد على عدد الصفحات والخصائص والربط مع الأنظمة. نحدّد الجدول معك في العرض قبل نبدأ.'],
    ['كيف تحسبون التكلفة؟','نراجع المطلوب والمحتوى والتصميم والتطوير، ونوضّح البنود والتكلفة في عرض المشروع.'],
    ['وش يشمل الدعم بعد الإطلاق؟','إذا تحتاج صيانة أو تحديثات، اذكرها في طلبك عشان نحدّد نطاق الدعم ومدته وتكلفته في الاتفاق.']
  ] : [
    ['How long does a project take?', 'Timing depends on pages, features and integrations. We agree on a schedule in the proposal.'],
    ['How is the price set?', 'We review content, design and development needs and itemise the cost in the proposal.'],
    ['What support is included?', 'Mention maintenance or updates in your enquiry so scope, duration and fees can be agreed in writing.']
  ]
  return (
    <section className="journey-faq" aria-labelledby="faq-title">
      <div className="faq-layout">
        <header className="faq-heading">
          <svg className="faq-art" viewBox="0 0 232 252" fill="none" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <path key={i} d="M28 88C28 4 194 0 194 82C194 139 110 126 110 174"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
                transform={`translate(${i * 1.35} ${i * .65}) rotate(${(i - 7) * 1.6} 110 174)`} />
            ))}
            <path className="faq-star" d="M120 197v45M97.5 219.5h45M104 204l32 31M104 235l32-31"
              stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <h2 id="faq-title">{ar ? 'أسئلة' : 'Common'}{' '}<span>{ar ? 'تتكرر' : 'questions'}</span></h2>
        </header>
        <div className="faq-list">
          {questions.map(([question, answer], i) => (
            <details key={i} name="journey-faq">
              <summary>
                <span className="faq-index" dir="ltr" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span>{question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
