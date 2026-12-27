import { useCallback, useEffect, useRef, useState } from 'react'

/** 휠, 키보드, 터치 입력으로 장면 번호를 바꾼다. */
export function useSceneNavigation(count: number, flow: boolean) {
  const [state, setState] = useState({ current: -1, previous: -1 })
  const [visible, setVisible] = useState(0)
  const currentRef = useRef(0)

  const go = useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(count - 1, target))
      setState((s) => {
        if (next === s.current) return s
        const direction = next > s.current ? 1 : -1
        document.documentElement.style.setProperty('--dir', String(direction))
        currentRef.current = next
        return { current: next, previous: s.current }
      })
    },
    [count],
  )

  // 첫 장면도 등장 모션이 보이도록 한 프레임 뒤에 켠다
  useEffect(() => {
    const frame = requestAnimationFrame(() => go(currentRef.current))
    return () => cancelAnimationFrame(frame)
  }, [go])

  useEffect(() => {
    if (flow) return
    const step = (delta: number) => go(currentRef.current + delta)

    // 마우스 휠은 한 칸에 한 장면, 터치패드 관성은 한 번으로 친다
    let lastAt = 0
    let lastMag = 0
    let lastSign = 0
    let steppedAt = 0
    let armed = true
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      e.preventDefault()
      const delta = e.deltaMode ? e.deltaY * 40 : e.deltaY
      const mag = Math.abs(delta)
      const sign = Math.sign(delta)
      const now = performance.now()
      if (!mag) return
      const gap = now - lastAt
      if (gap > 120 || sign !== lastSign || (mag > lastMag * 1.8 + 30 && now - steppedAt > 300)) armed = true
      const notch = mag >= 50 && mag === lastMag && gap > 30
      lastAt = now
      lastMag = mag
      lastSign = sign
      if (mag < 4) return
      if ((armed && now - steppedAt > 90) || (notch && now - steppedAt > 110)) {
        armed = false
        steppedAt = now
        step(sign)
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const onControl = (e.target as HTMLElement).closest('a,button')
      if (onControl && (e.key === ' ' || e.key === 'Enter')) return
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault()
        step(1)
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        step(-1)
      } else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(count - 1)
      else if (e.key >= '1' && e.key <= '9') go(Number(e.key) - 1)
    }

    let touchY: number | null = null
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (touchY === null) return
      const dy = touchY - e.changedTouches[0].clientY
      if (Math.abs(dy) > 40) step(Math.sign(dy))
      touchY = null
    }

    addEventListener('wheel', onWheel, { passive: false })
    addEventListener('keydown', onKey)
    addEventListener('touchstart', onTouchStart, { passive: true })
    addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      removeEventListener('wheel', onWheel)
      removeEventListener('keydown', onKey)
      removeEventListener('touchstart', onTouchStart)
      removeEventListener('touchend', onTouchEnd)
    }
  }, [flow, go, count])

  return { ...state, visible, go, markVisible: setVisible }
}
