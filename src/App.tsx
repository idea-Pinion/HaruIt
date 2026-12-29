import { useEffect } from 'react'
import { Background } from './components/Background'
import { Cursor } from './components/Cursor'
import { Menu } from './components/Menu'
import { Scene } from './components/Scene'
import { toggleFullscreen } from './fullscreen'
import { useFlowMode } from './hooks/useFlowMode'
import { useSceneNavigation } from './hooks/useSceneNavigation'
import { t } from './i18n'
import { scenes } from './scenes'

export default function App() {
  const flow = useFlowMode()
  const { current, previous, visible, go, markVisible } = useSceneNavigation(scenes.length, flow)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'f' && !e.altKey && !e.ctrlKey && !e.metaKey) toggleFullscreen()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <Background scene={flow ? visible : Math.max(current, 0)} />
      <main id="stage">
        {scenes.map(({ id, label, Content }, i) => (
          <Scene
            key={id}
            index={i}
            label={label}
            flow={flow}
            current={i === current}
            leaving={i === previous}
            onVisible={markVisible}
          >
            <Content />
          </Scene>
        ))}
      </main>
      {!flow && (
        <>
          <Menu labels={scenes.map((s) => s.label)} current={current} onSelect={go} />
          <a id="lang" href={t.other.href} lang={t.other.href === '/ja' ? 'ja' : 'ko'}>
            {t.other.label}
          </a>
          <button id="full" type="button" onClick={toggleFullscreen}>
            {t.fullscreen}
          </button>
        </>
      )}
      <Cursor />
    </>
  )
}
