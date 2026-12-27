import { useEffect, useRef } from 'react'
import './Cursor.css'

const enabled = () =>
  matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches

function burst(x: number, y: number) {
  for (let i = 0; i < 9; i++) {
    const spark = document.createElement('i')
    const angle = (i / 9) * Math.PI * 2
    spark.className = 'spark'
    spark.style.cssText = `left:${x}px;top:${y}px;background:${i % 2 ? '#9CCBF0' : '#4ECB96'};--x:${Math.cos(angle) * 56}px;--y:${Math.sin(angle) * 56}px`
    spark.onanimationend = () => spark.remove()
    document.body.append(spark)
  }
}

/** 점 + 뒤따라오는 링으로 된 마우스 포인터. 카드에는 빛을 비춘다. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled() || !dot.current || !ring.current) return
    const root = document.documentElement
    const dotEl = dot.current
    const ringEl = ring.current
    const mouse = { x: -100, y: -100 }
    const trail = { x: -100, y: -100 }
    let frame = 0

    const follow = () => {
      trail.x += (mouse.x - trail.x) * 0.28
      trail.y += (mouse.y - trail.y) * 0.28
      ringEl.style.transform = `translate(${trail.x}px,${trail.y}px)`
      frame = Math.abs(mouse.x - trail.x) + Math.abs(mouse.y - trail.y) > 0.3 ? requestAnimationFrame(follow) : 0
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (!root.classList.contains('pointing')) {
        trail.x = e.clientX
        trail.y = e.clientY
        root.classList.add('pointing')
      }
      mouse.x = e.clientX
      mouse.y = e.clientY
      dotEl.style.transform = `translate(${mouse.x}px,${mouse.y}px)`
      if (!frame) frame = requestAnimationFrame(follow)

      const target = e.target as Element
      ringEl.classList.toggle('hot', !!target.closest('a,button,.card'))
      const card = target.closest<HTMLElement>('.card')
      if (card) {
        const box = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${((e.clientX - box.left) / box.width) * 100}%`)
        card.style.setProperty('--my', `${((e.clientY - box.top) / box.height) * 100}%`)
      }
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ringEl.classList.add('down')
      burst(e.clientX, e.clientY)
    }
    const onUp = () => ringEl.classList.remove('down')
    const onLeave = () => root.classList.remove('pointing')

    root.classList.add('fine')
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('fine', 'pointing')
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <div id="cring" ref={ring} aria-hidden="true" />
      <div id="cdot" ref={dot} aria-hidden="true" />
    </>
  )
}
