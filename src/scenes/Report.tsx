import { useEffect, useState } from 'react'
import reportShot from '../assets/report.webp'
import { delay } from '../components/anim'
import { BrowserWindow } from '../components/BrowserWindow'
import { useSceneActive } from '../components/SceneContext'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Report.css'

/** 시연 순서: 0 대기 → 1 버튼 눌림 → 2 목표 추가 → 3 첫 목표 체크 → 4 마지막 목표 체크 */
const TIMES = [1200, 1500, 2000, 2350]
const DONE = TIMES.length

function useDemoStep() {
  const active = useSceneActive()
  const [step, setStep] = useState(DONE)

  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setStep(0)
    const timers = TIMES.map((time, i) => setTimeout(() => setStep(i + 1), time))
    return () => timers.forEach(clearTimeout)
  }, [active])

  return step
}

export function Report() {
  const step = useDemoStep()
  const goals = [
    { text: t.report.goals[0], rate: '67%', checked: step >= 3, waiting: step < 2 },
    { text: t.report.goals[1], rate: '57%', checked: false, waiting: false },
    { text: t.report.goals[2], rate: '86%', checked: step >= 4, waiting: false },
  ]

  return (
    <div className="box">
      <p className="kick a">{t.report.kick}</p>
      <Title>{t.report.title}</Title>
      <div className="rep">
        <figure className="shotwrap a fade" style={delay(60)}>
          <BrowserWindow>
            <img src={reportShot} width={1600} height={812} alt={t.report.alt} />
          </BrowserWindow>
          <div className={`card pick a pop${step >= 1 ? ' added' : ''}`} style={delay(220)}>
            <em>{t.report.pickLabel}</em>
            <b>{t.report.goals[0]}</b>
            <span className="add">
              <span className="plus">{t.report.add}</span>
              <span className="done">{t.report.added}</span>
            </span>
          </div>
          <figcaption className="cap">{t.report.cap1}</figcaption>
        </figure>
        <div className="a pop" style={delay(260)}>
          <div className="arrow" aria-hidden="true">→</div>
        </div>
        <figure className="a r" style={delay(180)}>
          <div className="card goals">
            <h3>{t.report.goalsTitle}</h3>
            <p>{t.report.goalsSub}</p>
            {goals.map((goal) => (
              <div key={goal.text} className={`goal${goal.checked ? ' chk' : ''}${goal.waiting ? ' wait' : ''}`}>
                <span className="mark">{goal.text}</span>
                <span>{goal.rate}</span>
              </div>
            ))}
          </div>
          <figcaption className="cap">{t.report.cap2}</figcaption>
        </figure>
      </div>
    </div>
  )
}
