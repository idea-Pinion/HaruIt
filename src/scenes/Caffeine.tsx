import caffeineShot from '../assets/caffeine.webp'
import { delay } from '../components/anim'
import { BrowserWindow } from '../components/BrowserWindow'
import { CountUp } from '../components/CountUp'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Caffeine.css'

const icons: IconName[] = ['search', 'clock', 'warning']

export function Caffeine() {
  return (
    <div className="box">
      <p className="kick a">{t.caffeine.kick}</p>
      <Title>{t.caffeine.title}</Title>
      <div className="scr">
        <div className="points">
          {t.caffeine.points.map((point, i) => (
            <div key={point.title} className="card point a l" style={delay(60 + i * 60)}>
              <Icon name={icons[i]} />
              <div>
                <b>{point.title}</b>
                <span className="t">{point.text}</span>
              </div>
            </div>
          ))}
        </div>
        <figure className="shotwrap a fade" style={delay(80)}>
          <BrowserWindow>
            <img src={caffeineShot} width={1600} height={782} alt={t.caffeine.alt} />
          </BrowserWindow>
          <figcaption className="cap">{t.caffeine.cap}</figcaption>
          <div className="card warn a pop" style={{ ...delay(400), background: '#FFF0F2', borderColor: '#F9C6CF' }}>
            <div className="row">
              <span>{t.caffeine.warnLabel}</span>
              <span className="tag">{t.caffeine.warnTag}</span>
            </div>
            <p className="now">
              {t.caffeine.now(
                <b>
                  <CountUp to={52} from={20} wait={700} />
                  mg
                </b>,
              )}
            </p>
            <small>{t.caffeine.without}</small>
            <small>{t.caffeine.deadline}</small>
          </div>
        </figure>
      </div>
    </div>
  )
}
