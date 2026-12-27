import { useEffect, useState } from 'react'
import reportShot from '../assets/report.webp'
import { delay } from '../components/anim'
import { BrowserWindow } from '../components/BrowserWindow'
import { useSceneActive } from '../components/SceneContext'
import { Title } from '../components/Title'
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
    { text: '카페인은 오후 5시 전에만 마시기', rate: '67%', checked: step >= 3, waiting: step < 2 },
    { text: '밤 12시 전에 휴대폰 내려놓기', rate: '57%', checked: false, waiting: false },
    { text: '수학 문제집 하루 30분', rate: '86%', checked: step >= 4, waiting: false },
  ]

  return (
    <div className="box">
      <p className="kick a">핵심 화면 ②</p>
      <Title>일주일을 읽고, 행동 하나를 이번 주 목표로</Title>
      <div className="rep">
        <figure className="shotwrap a fade" style={delay(60)}>
          <BrowserWindow>
            <img src={reportShot} width={1600} height={812} alt="주간 리포트: 학습·수면 그래프, AI 분석 코멘트, 이번 주 추천 목표" />
          </BrowserWindow>
          <div className={`card pick a pop${step >= 1 ? ' added' : ''}`} style={delay(220)}>
            <em>이번 주 추천 목표</em>
            <b>카페인은 오후 5시 전에만 마시기</b>
            <span className="add">
              <span className="plus">+ 이번 주 목표로 추가</span>
              <span className="done">✓ 목표에 추가됨</span>
            </span>
          </div>
          <figcaption className="cap">① 일주일 기록을 읽고 행동 하나를 제안</figcaption>
        </figure>
        <div className="a pop" style={delay(260)}>
          <div className="arrow" aria-hidden="true">→</div>
        </div>
        <figure className="a r" style={delay(180)}>
          <div className="card goals">
            <h3>수면 학습 목표</h3>
            <p>오늘 지킨 것 체크</p>
            {goals.map((goal) => (
              <div key={goal.text} className={`goal${goal.checked ? ' chk' : ''}${goal.waiting ? ' wait' : ''}`}>
                <span className="mark">{goal.text}</span>
                <span>{goal.rate}</span>
              </div>
            ))}
          </div>
          <figcaption className="cap">② 매일 체크 · 목표마다 달성률</figcaption>
        </figure>
      </div>
    </div>
  )
}
