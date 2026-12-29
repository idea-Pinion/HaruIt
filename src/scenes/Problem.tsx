import { delay, order } from '../components/anim'
import { CountUp } from '../components/CountUp'
import { Icon } from '../components/Icon'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Problem.css'

export function Problem() {
  return (
    <div className="box">
      <p className="kick a">{t.problem.kick}</p>
      <Title>{t.problem.title}</Title>
      <div className="g3">
        <article className="card stat a" style={delay(60)}>
          <Icon name="clock" />
          <div className="big">
            <CountUp to={5.8} decimals={1} />
            <small>{t.problem.sleepUnit}</small>
          </div>
          <h3>{t.problem.sleepName}</h3>
          <p>{t.problem.sleepNote}</p>
          <div className="meter">
            <span className="zone" />
            <span className="fill" />
          </div>
          <div className="scale">
            <span>{t.problem.scaleMin}</span>
            <span>{t.problem.scaleGoal}</span>
          </div>
        </article>
        <article className="card stat a" style={delay(130)}>
          <Icon name="bolt" />
          <div className="big">
            <CountUp to={29.2} decimals={1} />
            <small>%</small>
          </div>
          <h3>{t.problem.drinkName}</h3>
          <p>{t.problem.drinkNote}</p>
          <div className="ten" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={order(i)} />
            ))}
          </div>
        </article>
        <article className="card stat loop a" style={delay(200)}>
          <Icon name="loop" />
          <h3>{t.problem.loopName}</h3>
          <ol>
            {t.problem.loop.flatMap((text, i) => [
              ...(i ? [<li key={`arrow-${i}`} className="down">↓</li>] : []),
              <li key={text} className="step" style={order(i)}>
                {text}
              </li>,
            ])}
          </ol>
        </article>
      </div>
      <p className="src a fade" style={delay(260)}>
        {t.problem.source}
      </p>
    </div>
  )
}
