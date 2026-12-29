import { useEffect, useState, type CSSProperties } from 'react'
import mainShot from '../assets/main.webp'
import { delay } from '../components/anim'
import { BrowserWindow } from '../components/BrowserWindow'
import { Icon, type IconName } from '../components/Icon'
import { useSceneActive } from '../components/SceneContext'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Service.css'

type Feature = {
  icon: IconName
  /** 원본 캡처(1600×1000) 안의 영역 [x, y, 가로, 세로] */
  region: [number, number, number, number]
  /** 확대 카드 [가로폭, left, top]. 없으면 테두리만 표시 */
  zoom?: [number, number, number]
}

const features: Feature[] = [
  { icon: 'moon', region: [832, 113, 312, 41], zoom: [500, 200, 110] },
  { icon: 'calendar', region: [62, 171, 1056, 808] },
  { icon: 'timer', region: [1140, 170, 398, 560], zoom: [270, 170, 80] },
  { icon: 'heart', region: [1140, 744, 398, 236], zoom: [440, 20, 210] },
]

function zoomStyle({ region: [x, y, w, h], zoom }: Feature): CSSProperties | undefined {
  if (!zoom) return
  const [width, left, top] = zoom
  const ratio = width / w
  return {
    width,
    height: h * ratio,
    left,
    top,
    backgroundImage: `url("${mainShot}")`,
    backgroundSize: 1600 * ratio,
    backgroundPosition: `${-x * ratio}px ${-y * ratio}px`,
  }
}

export function Service() {
  const active = useSceneActive()
  const [selected, setSelected] = useState(-1)
  const [clicked, setClicked] = useState(0) // 직접 누르면 자동 순환을 잠시 늦춘다

  // 장면에 들어올 때마다 처음부터
  useEffect(() => {
    if (!active) return
    setSelected(-1)
    setClicked(0)
  }, [active])

  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const wait = selected < 0 ? 600 : clicked ? 4000 : 2500
    const timer = setTimeout(() => {
      setSelected((selected + 1) % features.length)
      setClicked(0)
    }, wait)
    return () => clearTimeout(timer)
  }, [active, selected, clicked])

  const feature = features[selected]
  const [x, y, w, h] = feature?.region ?? features[0].region

  return (
    <div className="box">
      <p className="kick a">{t.service.kick}</p>
      <Title>{t.service.title}</Title>
      <div className="svc">
        <div className="picks">
          {features.map((f, i) => (
            <button
              key={f.icon}
              type="button"
              className="card pickb a l"
              style={delay(60 + i * 50)}
              aria-pressed={i === selected}
              onClick={() => {
                setSelected(i)
                setClicked((n) => n + 1)
              }}
            >
              <Icon name={f.icon} />
              <span>
                <b>{t.service.features[i].name}</b>
                <span className="t">{t.service.features[i].text}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="screen a fade" style={delay(80)}>
          <BrowserWindow>
            <div className="shot">
              <img src={mainShot} width={1600} height={1000} alt={t.service.alt} />
              <div
                className={`ring${feature ? ' show' : ''}`}
                style={{ left: `${x / 16}%`, top: `${y / 10}%`, width: `${w / 16}%`, height: `${h / 10}%` }}
              />
            </div>
          </BrowserWindow>
          {features.map(
            (f, i) =>
              f.zoom && <div key={f.icon} className={`zoom${i === selected ? ' show' : ''}`} style={zoomStyle(f)} aria-hidden="true" />,
          )}
        </div>
      </div>
    </div>
  )
}
