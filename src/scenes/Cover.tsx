import { delay } from '../components/anim'
import { Logo } from '../components/Logo'
import './Cover.css'

export function Cover() {
  return (
    <div className="box center">
      <p className="chip a">청소년 수면 · 생활 자기관리</p>
      <Logo start={60} />
      <p className="lead a" style={delay(200)}>
        잠 · 공부 · 카페인을 <b>연결해서</b> 봅니다
      </p>
      <p className="lead2 a" style={delay(260)}>
        기록에서 끝나지 않고, 다음 주에 바꿀 행동 하나까지
      </p>
      <p className="team a" style={delay(320)}>
        Team Pinion · 한승희 FE · 박수영 Design · 전민서 DevOps·BE · 김세희 BE
      </p>
      <p className="cue a fade" style={delay(420)}>
        휠 또는 → 키로 넘기기
      </p>
    </div>
  )
}
