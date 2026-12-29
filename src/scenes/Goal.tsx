import { delay } from '../components/anim'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Goal.css'

const icons: IconName[] = ['book', 'chart', 'bulb', 'check']

export function Goal() {
  return (
    <div className="box center">
      <p className="chip a">{t.goal.chip}</p>
      <Title className="goalhead">{t.goal.title}</Title>
      <p className="a" style={delay(80)}>
        {t.goal.sub}
      </p>
      <div className="steps">
        {t.goal.steps.map((step, i) => (
          <article key={step.name} className="card stepc a" style={delay(110 + i * 50, i)}>
            <Icon name={icons[i]} />
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <p className="msg a pop" style={delay(320)}>
        {t.goal.message}
      </p>
    </div>
  )
}
