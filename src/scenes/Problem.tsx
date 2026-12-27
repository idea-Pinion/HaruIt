import { delay, order } from '../components/anim'
import { CountUp } from '../components/CountUp'
import { Icon } from '../components/Icon'
import { Title } from '../components/Title'
import './Problem.css'

const loop = ['잠이 모자란다', '카페인으로 버틴다', '또 늦게 잔다']

export function Problem() {
  return (
    <div className="box">
      <p className="kick a">문제</p>
      <Title>잠이 모자라서 마시고, 마셔서 또 늦게 잡니다</Title>
      <div className="g3">
        <article className="card stat a" style={delay(60)}>
          <Icon name="clock" />
          <div className="big">
            <CountUp to={5.8} decimals={1} />
            <small>시간</small>
          </div>
          <h3>고등학생 평일 평균 수면</h3>
          <p>권장 8~10시간보다 2시간 넘게 부족</p>
          <div className="meter">
            <span className="zone" />
            <span className="fill" />
          </div>
          <div className="scale">
            <span>0시간</span>
            <span>권장 8~10시간</span>
          </div>
        </article>
        <article className="card stat a" style={delay(130)}>
          <Icon name="bolt" />
          <div className="big">
            <CountUp to={29.2} decimals={1} />
            <small>%</small>
          </div>
          <h3>고카페인 음료 주 3회 이상</h3>
          <p>고등학생 10명 중 3명</p>
          <div className="ten" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={order(i)} />
            ))}
          </div>
        </article>
        <article className="card stat loop a" style={delay(200)}>
          <Icon name="loop" />
          <h3>끊기지 않는 고리</h3>
          <ol>
            {loop.flatMap((text, i) => [
              ...(i ? [<li key={`arrow-${i}`} className="down">↓</li>] : []),
              <li key={text} className="step" style={order(i)}>
                {text}
              </li>,
            ])}
          </ol>
        </article>
      </div>
      <p className="src a fade" style={delay(260)}>
        출처: 여성가족부 「2022 청소년 통계」 · 질병관리청 「2025 청소년건강행태조사」
      </p>
    </div>
  )
}
