import { Fragment } from 'react'
import { delay, order } from '../components/anim'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Stack.css'

const stacks: { icon: IconName; name: string }[] = [
  { icon: 'code', name: 'Frontend' },
  { icon: 'database', name: 'Backend' },
  { icon: 'cloud', name: 'Infra' },
  { icon: 'chat', name: 'AI' },
]

export function Stack() {
  return (
    <div className="box">
      <p className="kick a">{t.stack.kick}</p>
      <Title>{t.stack.title}</Title>
      <div className="g4">
        {stacks.map((stack, i) => (
          <article key={stack.name} className="card tech a" style={delay(60 + i * 50)}>
            <div className="top" />
            <Icon name={stack.icon} />
            <h3>{stack.name}</h3>
            <ul>
              {t.stack.cards[i].items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{t.stack.cards[i].note}</p>
          </article>
        ))}
      </div>
      <div className="card pipe a" style={delay(280)}>
        <strong>{t.stack.pipeLabel}</strong>
        {t.stack.pipeline.map((name, i) => (
          <Fragment key={name}>
            {i > 0 && <i>→</i>}
            <span style={order(i)}>{name}</span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
