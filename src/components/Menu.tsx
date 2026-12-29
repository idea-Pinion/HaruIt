import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { t } from '../i18n'
import './Menu.css'

type Props = { labels: string[]; current: number; onSelect: (index: number) => void }

export function Menu({ labels, current, onSelect }: Props) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [pill, setPill] = useState({ x: 0, width: 0 })

  const measure = useCallback(() => {
    const button = buttons.current[current]
    if (button) setPill({ x: button.offsetLeft, width: button.offsetWidth })
  }, [current])

  useLayoutEffect(measure, [measure])

  useEffect(() => {
    void document.fonts.ready.then(measure)
    addEventListener('resize', measure)
    document.fonts.addEventListener('loadingdone', measure) // 글꼴이 늦게 와도 알약 위치를 다시 잰다
    return () => {
      removeEventListener('resize', measure)
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [measure])

  return (
    <nav id="menu" aria-label={t.menuLabel}>
      <i id="pill" aria-hidden="true" style={{ width: pill.width, transform: `translateX(${pill.x}px)` }} />
      {labels.map((label, i) => (
        <button
          key={label}
          ref={(el) => {
            buttons.current[i] = el
          }}
          type="button"
          aria-current={i === current ? 'step' : undefined}
          onClick={() => onSelect(i)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
