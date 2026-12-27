import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import './Background.css'

/** 장면별 큰 방울 위치 [가로 vw, 세로 vh, 배율] */
const SCENES: [number, number, number][][] = [
  [[4, 4, 1], [94, 100, 1.3], [82, 2, 0.26], [10, 100, 0.42], [90, 32, 0.1]],
  [[100, 0, 0.74], [0, 100, 0.82], [96, 50, 0.16], [50, 110, 0.3], [5, 8, 0.16]],
  [[0, 100, 0.9], [100, 0, 0.9], [10, 14, 0.2], [92, 82, 0.3], [50, -6, 0.16]],
  [[102, 6, 0.8], [-6, 90, 0.85], [58, -8, 0.2], [2, 6, 0.24], [90, 98, 0.12]],
  [[0, 0, 0.74], [104, 92, 0.82], [28, 108, 0.24], [96, 8, 0.3], [6, 94, 0.14]],
  [[98, 2, 0.72], [2, 98, 0.84], [50, -10, 0.22], [105, 70, 0.34], [4, 28, 0.1]],
  [[8, 104, 0.8], [99, 4, 0.74], [97, 92, 0.2], [-2, 10, 0.3], [93, 96, 0.12]],
  [[104, 0, 0.66], [-6, 100, 0.8], [40, -8, 0.16], [95, 100, 0.34], [4, 8, 0.13]],
  [[6, 2, 1], [96, 98, 1.3], [80, 0, 0.28], [12, 98, 0.42], [92, 30, 0.1]],
]

/** [색, 떠다니는 주기] — 앞의 둘과 뒤의 셋은 시차 깊이가 다르다 */
const BUBBLES: ['g' | 'b', number][] = [['g', 11], ['b', 14], ['b', 9], ['g', 10], ['g', 7]]
const LAYERS = [
  { depth: 26, items: [0, 1] },
  { depth: 44, items: [2, 3, 4] },
]

const rand = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

/** 작은 방울은 가장자리 쪽에 둬서 글을 가리지 않게 한다 */
function dotPositions(scene: number, width: number, height: number) {
  return Array.from({ length: 16 }, (_, n) => {
    const side = n % 4
    const a = rand(scene * 31 + n * 7 + 3)
    const b = rand(scene * 17 + n * 13 + 5)
    return {
      x: (side === 0 ? a * 0.09 : side === 1 ? 0.91 + a * 0.08 : a) * width,
      y: (side === 2 ? a * 0.02 + b * 0.08 : side === 3 ? 0.88 + b * 0.1 : b) * height,
      size: 8 + rand(n + 1) * 22,
    }
  })
}

export function Background({ scene }: { scene: number }) {
  const [size, setSize] = useState({ width: innerWidth, height: innerHeight })
  const dots = useMemo(() => dotPositions(scene, size.width, size.height), [scene, size])
  const layers = useRef<(HTMLDivElement | null)[]>([])
  const dotRefs = useRef<(HTMLElement | null)[]>([])
  const dotsRef = useRef(dots)

  useEffect(() => {
    dotsRef.current = dots
  }, [dots])

  useEffect(() => {
    const onResize = () => setSize({ width: innerWidth, height: innerHeight })
    // 마우스를 따라 배경이 살짝 밀리고, 작은 방울은 피한다
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      layers.current.forEach((layer) => {
        if (!layer) return
        const depth = Number(layer.dataset.depth)
        layer.style.translate = `${(0.5 - e.clientX / innerWidth) * depth}px ${(0.5 - e.clientY / innerHeight) * depth}px`
      })
      dotsRef.current.forEach((d, i) => {
        const dx = d.x - e.clientX
        const dy = d.y - e.clientY
        const distance = Math.hypot(dx, dy) || 1
        const push = Math.max(0, 170 - distance) * 0.6
        const el = dotRefs.current[i]
        if (el) el.style.translate = `${(dx / distance) * push}px ${(dy / distance) * push}px`
      })
    }
    addEventListener('resize', onResize)
    addEventListener('pointermove', onMove, { passive: true })
    return () => {
      removeEventListener('resize', onResize)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div id="bg" aria-hidden="true">
      {LAYERS.map((layer, l) => (
        <div
          key={layer.depth}
          className="layer"
          data-depth={layer.depth}
          ref={(el) => {
            layers.current[l] = el
          }}
        >
          {layer.items.map((n) => {
            const [color, seconds] = BUBBLES[n]
            const [x, y, scale] = SCENES[scene][n]
            const style = { '--t': `${seconds}s`, transform: `translate(${x}vw,${y}vh) scale(${scale})` }
            return <i key={n} className={`bub ${color}`} style={style as CSSProperties} />
          })}
        </div>
      ))}
      <div
        className="layer"
        data-depth={14}
        ref={(el) => {
          layers.current[LAYERS.length] = el
        }}
      >
        {dots.map((d, i) => (
          <i
            key={i}
            className="dot"
            ref={(el) => {
              dotRefs.current[i] = el
            }}
            style={{
              width: d.size,
              height: d.size,
              background: i % 2 ? '#9CCBF0' : '#4ECB96',
              transform: `translate(${d.x}px,${d.y}px)`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
