import { delay } from '../components/anim'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import './Goal.css'

const steps: { icon: IconName; name: string; text: string }[] = [
  { icon: 'book', name: '기록', text: '잠 · 공부 · 카페인 · 컨디션' },
  { icon: 'chart', name: '분석', text: '청소년 기준으로 판단' },
  { icon: 'bulb', name: '제안', text: '다음 주에 바꿀 행동 하나' },
  { icon: 'check', name: '실천', text: '매일 체크하고 달성률 확인' },
]

export function Goal() {
  return (
    <div className="box center">
      <p className="chip a">우리의 목표</p>
      <Title className="goalhead">청소년이 자기 잠을 스스로 지키게</Title>
      <p className="a" style={delay(80)}>
        청소년 수면권 보장과 자기관리 역량 강화
      </p>
      <div className="steps">
        {steps.map((step, i) => (
          <article key={step.name} className="card stepc a" style={delay(110 + i * 50, i)}>
            <Icon name={step.icon} />
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <p className="msg a pop" style={delay(320)}>
        기록이 아니라, 행동이 바뀌게
      </p>
    </div>
  )
}
