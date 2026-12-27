import { useEffect, useRef, useState, type ReactNode } from 'react'
import { SceneContext } from './SceneContext'

type Props = {
  index: number
  label: string
  flow: boolean
  current: boolean
  leaving: boolean
  onVisible: (index: number) => void
  children: ReactNode
}

export function Scene({ index, label, flow, current, leaving, onVisible, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  const active = flow ? seen : current

  useEffect(() => {
    if (!flow || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        onVisible(index)
      },
      { threshold: 0.12 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [flow, index, onVisible])

  return (
    <section
      ref={ref}
      className={`page${active ? ' on' : ''}${!flow && leaving ? ' leaving' : ''}`}
      aria-label={label}
      inert={!flow && !current}
    >
      <SceneContext.Provider value={active}>{children}</SceneContext.Provider>
    </section>
  )
}
