import { useEffect, useLayoutEffect, useState } from 'react'

const isFlow = () => innerWidth < 620 || (innerWidth < 1000 && innerHeight > innerWidth * 1.25)

/** 세로로 좁은 화면은 일반 스크롤(flow), 그 외에는 고정 화면에 맞춰 확대·축소한다. */
export function useFlowMode() {
  const [flow, setFlow] = useState(isFlow)

  useEffect(() => {
    const update = () => {
      setFlow(isFlow())
      const scale = Math.min((innerWidth - 50) / 1220, (innerHeight - 76) / 676)
      document.documentElement.style.setProperty('--s', String(scale))
    }
    update()
    addEventListener('resize', update)
    return () => removeEventListener('resize', update)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('flow', flow)
  }, [flow])

  return flow
}
