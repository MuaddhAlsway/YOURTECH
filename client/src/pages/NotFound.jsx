import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '../components/LocalizedLink'
import { useLanguage } from '../language'
import '../styles/NotFound.css'

function Orbit404() {
  return (
    <svg className="lost-orbit" viewBox="0 0 900 360" fill="none" aria-hidden="true">
      <defs>
        <path id="lost-four" fill="#edf4ff" fillRule="evenodd"
          d="M0 187 129 0H214V174H248V229H214V282H145V229H0ZM68 174H145V60Z" />
        <radialGradient id="lost-sphere" cx=".26" cy=".18" r=".87">
          <stop stopColor="#438aff" />
          <stop offset=".52" stopColor="#064fd4" />
          <stop offset="1" stopColor="#031943" />
        </radialGradient>
        <path id="lost-star" d="M-9 0H9M0-9V9" stroke="currentColor" strokeWidth="2" />
      </defs>
      <use href="#lost-four" x="26" y="39" />
      <use href="#lost-four" x="626" y="39" />
      <g transform="translate(450 180) rotate(-21)">
        <ellipse rx="251" ry="57" stroke="#d1ff42" strokeWidth="3" />
        <g transform="rotate(33)">
          <circle r="144" fill="url(#lost-sphere)" stroke="#8abbff" strokeWidth="2" />
          <g stroke="#9cccff" strokeWidth="1.2" opacity=".74">
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse key={i} rx={144 * Math.sin(i * Math.PI / 16)} ry="144" />
            ))}
            <path d="M0-144V144" />
            {Array.from({ length: 15 }, (_, i) => {
              const angle = (i - 7) * Math.PI / 16
              const radius = 144 * Math.cos(angle)
              return <ellipse key={i} cy={140 * Math.sin(angle)} rx={radius} ry={radius * .22} />
            })}
          </g>
          <circle r="143" stroke="#79baff" strokeDasharray="2 6" />
        </g>
        <path d="M-251 0a251 57 0 0 0 502 0" stroke="#d1ff42" strokeWidth="5" />
        <g transform="translate(206 32)">
          <circle r="38" fill="#061b35" />
          <path className="lost-orbit__mark" d="M-25 0H25M0-25V25M-18-18 18 18M-18 18 18-18"
            stroke="#d1ff42" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
      <g color="#d1ff42">
        <use href="#lost-star" x="303" y="63" />
        <use href="#lost-star" x="592" y="295" />
        <circle cx="326" cy="89" r="3" fill="currentColor" />
        <circle cx="562" cy="318" r="3" fill="currentColor" />
      </g>
    </svg>
  )
}

export default function NotFound() {
  const arabic = useLanguage() === 'ar'
  const Arrow = arabic ? ArrowRight : ArrowLeft

  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]')
    if (!robots) return
    const previous = robots.content
    robots.content = 'noindex, follow'
    return () => { robots.content = previous }
  }, [])

  return (
    <section className="not-found" aria-labelledby="missing-title">
      <Orbit404 />
      <h1 id="missing-title">
        <span className="lost-code">404 — </span>
        {arabic ? 'ما لقينا الصفحة' : 'Page not found'}
      </h1>
      <p>{arabic ? 'شكل الرابط قديم أو فيه خطأ. خلّنا نرجع للرئيسية.' : 'This link may be outdated or typed incorrectly.'}</p>
      <Link to="/">
        <Arrow size={20} aria-hidden="true" />
        {arabic ? 'ارجع للرئيسية' : 'Back to home'}
      </Link>
    </section>
  )
}

