import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Asterisk } from 'lucide-react'
import { useLanguage } from '../language'
import { clients } from '../data/clients'
import '../styles/PartnerBand.css'

function Dunes() {
  const artwork = useRef(null)

  useEffect(() => {
    const svg = artwork.current
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const wave = gsap.to(svg.querySelectorAll('path'), {
        attr: {
          d: i => `M-60 ${100 - i * 2} C180 ${-45 + i * 9} 460 ${220 - i * 8} 745 ${86 + i} S1220 ${205 - i * 10} 1500 ${30 + i * 4}`
        },
        duration: 5.5,
        ease: 'sine.inOut',
        stagger: { each: .065, repeat: -1, yoyo: true },
        paused: true
      })
      const observer = new IntersectionObserver(([entry]) => {
        wave.paused(!entry.isIntersecting)
      })
      observer.observe(svg)
      return () => observer.disconnect()
    })
    return () => motion.revert()
  }, [])

  return (
    <svg ref={artwork} className="partner-dunes" viewBox="0 0 1440 180" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dune-light">
          <stop stopColor="#126bf3" />
          <stop offset=".22" stopColor="#7aaeff" />
          <stop offset=".47" stopColor="#134997" />
          <stop offset=".76" stopColor="#468aff" />
          <stop offset="1" stopColor="#004ac9" />
        </linearGradient>
      </defs>
      <g stroke="url(#dune-light)" strokeWidth=".9">
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} opacity={.26 + i * .014}
            d={`M-60 ${20 + i * 5} C240 ${255 - i * 11} 356 ${-16 + i * 6} 685 ${103 + i * 2} S1110 ${-108 + i * 12} 1500 ${96 - i * 2}`} />
        ))}
      </g>
    </svg>
  )
}

export default function OurClients() {
  const ar = useLanguage() === 'ar'
  return (
    <section className="partner-band" aria-labelledby="partner-title">
      <h2 id="partner-title" aria-label={ar ? 'من عملائنا' : undefined}>
        <Asterisk aria-hidden="true" strokeWidth={2.5} />
        {ar ? 'من عمــــــلائنا' : 'Our clients'}
      </h2>
      <ul className="partner-marks">
        {clients.map(client => (
          <li key={client.id} className={`partner-mark partner-mark--${client.id}`}>
            <img src={client.logo} alt={client.name} />
          </li>
        ))}
      </ul>
      <Dunes />
    </section>
  )
}
