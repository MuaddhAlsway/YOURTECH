import { useLayoutEffect } from 'react'

const duration = 4000
const exitDuration = 450
const circle = 2 * Math.PI

// Project a twisted ribbon around the brand mark, one strand at a time.
function drawRibbon(ctx, time) {
  const size = ctx.canvas.width
  ctx.setTransform(size / 720, 0, 0, size / 720, size / 2, size / 2)
  ctx.clearRect(-360, -360, 720, 720)
  ctx.globalCompositeOperation = 'lighter'
  ctx.lineWidth = 1.05
  for (let i = 0; i < 56; i++) {
    const phase = circle * i / 56
    ctx.strokeStyle = i % 14 === 0 ? 'rgba(195,255,94,.7)' : 'rgba(34,125,255,.32)'
    ctx.beginPath()
    for (let j = 0; j <= 240; j++) {
      const angle = circle * j / 240
      const wave = 3 * angle + time * 1.2
      const radius = 212 + 37 * Math.cos(wave) + 66 * Math.cos(phase + wave)
      const depth = 45 * Math.sin(phase + wave) + 30 * Math.sin(wave)
      const x = radius * Math.cos(angle)
      const y = radius * Math.sin(angle) * .87 + depth * .56
      ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.stroke()
  }
}

export default function PageLoader({ ready = false }) {
  useLayoutEffect(() => {
    const loader = document.getElementById('page-loader')
    const root = document.getElementById('root')
    const canvas = loader.querySelector('canvas')
    const clock = loader.querySelector('.loader-time')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Keep the original start time across the initial HTML, fallback and route.
    const start = Number(loader.dataset.start ?? performance.now())
    loader.dataset.start = start
    loader.hidden = false
    root.inert = true
    const ctx = canvas.getContext('2d')
    let frame
    let lastPaint = -Infinity
    function paint(now) {
      const elapsed = Math.max(0, now - start)
      if (now - lastPaint >= 32) {
        if (ctx && (!reduced || lastPaint === -Infinity)) drawRibbon(ctx, elapsed / 1000)
        clock.textContent = (Math.ceil(Math.max(0, duration - elapsed) / 100) / 10).toFixed(1).padStart(4, '0')
        loader.style.setProperty('--elapsed', Math.min(100, elapsed / duration * 100) + '%')
        lastPaint = now
      }
      if (!reduced || elapsed < duration) frame = requestAnimationFrame(paint)
    }
    paint(performance.now())

    let reveal, finish
    if (ready) {
      const remaining = Math.max(0, duration - (performance.now() - start))
      reveal = setTimeout(() => loader.classList.add('loader-ready'), Math.max(0, remaining - exitDuration))
      finish = setTimeout(() => {
        cancelAnimationFrame(frame)
        loader.hidden = true
        delete loader.dataset.start
        root.inert = false
      }, remaining)
    }
    return () => {
      clearTimeout(reveal)
      clearTimeout(finish)
      cancelAnimationFrame(frame)
      loader.classList.remove('loader-ready')
      root.inert = false
    }
  }, [ready])

  return null
}
