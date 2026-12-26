import { useLayoutEffect } from 'react'
import gsap from 'gsap'

// Observe individual entries so content below the fold animates only when reached.
// Keep transforms owned by the existing carousels and ScrollTriggers untouched.
const groups = {
  rise: [
    '.navbar__inner', '.about-hero__eyebrow', '.about-hero__line', '.about-hero__bottom',
    '.hero__content > *', '.hero__feature-controls', '.partner-band h2',
    '.selected-work__constellation-intro', '.selected-work__constellation-info',
    '.about-preview__modern-copy', '.faq-heading', '.faq-list details',
    '.who-we-are__copy', '.who-we-are__note', '.our-philosophy__statement',
    '.our-philosophy__principles article', '.our-vision__article',
    '.lets-build-future__content', '.guide-intro', '.guide article > *',
    '.service-lens__intro', '.service-lens__choices button', '.service-lens__answer',
    '.service-sequence__intro', '.service-sequence__step', '.services-cta__content',
    '.folio-title', '.folio-tabs', '.folio > h1', '.folio-case article',
    '.contact-page header > *', '.contact-page form > div:not([role])',
    '.contact-page form > button', '.legal-page__hero', '.legal-page__intro',
    '.legal-page__content section', '.legal-page__footer',
    '.not-found > :not(svg)', '.site-footer__top', '.site-footer__hero',
    '.site-footer__grid', '.site-footer__bottom'
  ],
  unveil: [
    '.about-hero__visual', '.hero__portrait', '.selected-work__constellation-stage',
    '.about-preview__modern-image-wrap', '.our-vision__cover',
    '.folio-grid > a', '.folio-views img'
  ],
  glide: ['.guide-list > a > div'],
  logos: ['.partner-mark img'],
  trace: ['.partner-dunes'],
  orbit: ['.lost-orbit']
}

const selectors = Object.entries(groups).map(([effect, list]) => [effect, list.join(',')])
const all = selectors.map(([, selector]) => selector).join(',')

function startMotion(root) {
  const active = new Map()
  const seen = new WeakSet()
  const rtl = () => document.documentElement.dir === 'rtl'

  function animate(el, props, delay = 0) {
    if (el.contains(document.activeElement)) return
    active.get(el)?.revert()
    const options = {
      duration: .58, ease: 'power3.out', delay, ...props,
      onComplete() {
        active.delete(el)
        // Restore the author's CSS, including responsive and hover transforms.
        this.revert()
      }
    }
    const tween = props.clipPath
      ? gsap.fromTo(el, { clipPath: props.clipPath }, { ...options, clipPath: "inset(0% 0% 0% 0%)" })
      : gsap.from(el, options)
    active.set(el, tween)
  }

  function reveal(el, delay) {
    const effect = selectors.find(([, selector]) => el.matches(selector))?.[0]
    switch (effect) {
      case 'unveil':
        animate(el, {
          clipPath: rtl() ? 'inset(0% 0% 0% 98%)' : 'inset(0% 98% 0% 0%)',
          duration: .78, ease: 'power3.inOut'
        }, delay)
        break
      case 'trace':
        animate(el, { opacity: 0, scaleY: .15, transformOrigin: '50% 100%', duration: 1.1 }, delay)
        break
      case 'orbit':
        animate(el, { opacity: 0, scale: .85, rotation: rtl() ? 4 : -4, duration: .95 }, delay)
        break
      case 'logos': {
        const position = Array.from(el.closest('ul').children).indexOf(el.parentElement)
        animate(el, { y: 14, scale: .9, opacity: 0, duration: .65 }, position * .09)
        break
      }
      case 'glide':
        animate(el, { x: rtl() ? 22 : -22, opacity: 0 }, delay)
        break
      default:
        animate(el, { y: 22, opacity: 0 }, delay)
    }
  }

  const viewport = new IntersectionObserver(entries => {
    const order = new Map()
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue
      viewport.unobserve(target)
      const index = order.get(target.parentElement) || 0
      order.set(target.parentElement, index + 1)
      reveal(target, Math.min(index, 4) * .065)
    }
  })

  function watch(el) {
    if (seen.has(el)) return
    seen.add(el)
    viewport.observe(el)
  }

  // Home sections load separately. Filtering the portfolio and changing a
  // portrait also inserts elements without remounting the route.
  const additions = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue
        if (node.matches(all)) watch(node)
        node.querySelectorAll(all).forEach(watch)
      }
      for (const node of record.removedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue
        viewport.unobserve(node)
        node.querySelectorAll(all).forEach(el => viewport.unobserve(el))
      }
    }
  })

  function finishOnFocus(event) {
    for (const [el, tween] of active) {
      if (el.contains(event.target)) tween.progress(1)
    }
  }

  function onToggle(event) {
    if (!event.target.matches('details[open]')) return
    const answer = event.target.querySelector('p')
    if (answer) animate(answer, { y: -8, opacity: 0, duration: .32 })
  }

  root.querySelectorAll(all).forEach(watch)
  additions.observe(root, { childList: true, subtree: true })
  root.addEventListener('toggle', onToggle, true)
  root.addEventListener('focusin', finishOnFocus)
  return () => {
    additions.disconnect()
    viewport.disconnect()
    root.removeEventListener('toggle', onToggle, true)
    root.removeEventListener('focusin', finishOnFocus)
    for (const tween of active.values()) tween.revert()
    active.clear()
  }
}

export default function PageMotion() {
  useLayoutEffect(() => {
    const loader = document.getElementById('page-loader')
    const root = document.getElementById('root')
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    function sync() {
      if (preference.matches || !loader.hidden) {
        stop?.()
        stop = undefined
      } else if (!stop) {
        stop = startMotion(root)
      }
    }
    const visibility = new MutationObserver(sync)
    visibility.observe(loader, { attributes: true, attributeFilter: ['hidden'] })
    preference.addEventListener('change', sync)
    sync()
    return () => {
      visibility.disconnect()
      preference.removeEventListener('change', sync)
      stop?.()
    }
  }, [])
  return null
}
