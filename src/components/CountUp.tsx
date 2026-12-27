import { useEffect, useState } from 'react'
import { useSceneActive } from './SceneContext'

type Props = { to: number; from?: number; decimals?: number; wait?: number }

/** 장면이 켜지면 from에서 to까지 올라가는 숫자 */
export function CountUp({ to, from = 0, decimals = 0, wait = 150 }: Props) {
  const active = useSceneActive()
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    setValue(from)
    const start = performance.now() + wait
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1100))
      setValue(from + (to - from) * (1 - (1 - t) ** 4))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, to, from, wait])

  return <>{value.toFixed(decimals)}</>
}
