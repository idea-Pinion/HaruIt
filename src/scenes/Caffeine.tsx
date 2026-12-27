import caffeineShot from '../assets/caffeine.webp'
import { delay } from '../components/anim'
import { BrowserWindow } from '../components/BrowserWindow'
import { CountUp } from '../components/CountUp'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import './Caffeine.css'

const points: { icon: IconName; title: string; text: string }[] = [
  { icon: 'search', title: '음료를 고르면 바로 계산', text: '반감기 5시간 기준 예측' },
  { icon: 'clock', title: '잠들 때 남는 양', text: '50mg 이상이면 ‘수면 방해 주의’' },
  { icon: 'warning', title: '하루 권고 125mg', text: '그래프에 빨간 선으로 표시' },
]

export function Caffeine() {
  return (
    <div className="box">
      <p className="kick a">핵심 화면 ①</p>
      <Title>마시기 전에, 잠들 때 남을 양을 보여 줍니다</Title>
      <div className="scr">
        <div className="points">
          {points.map((point, i) => (
            <div key={point.title} className="card point a l" style={delay(60 + i * 60)}>
              <Icon name={point.icon} />
              <div>
                <b>{point.title}</b>
                <span className="t">{point.text}</span>
              </div>
            </div>
          ))}
        </div>
        <figure className="shotwrap a fade" style={delay(80)}>
          <BrowserWindow>
            <img src={caffeineShot} width={1600} height={782} alt="카페인 기록 화면: 음료 선택, 요일별 카페인 그래프와 권고 125mg 선" />
          </BrowserWindow>
          <figcaption className="cap">카페인 기록 · 에너지음료를 고른 상태</figcaption>
          <div className="card warn a pop" style={{ ...delay(400), background: '#FFF0F2', borderColor: '#F9C6CF' }}>
            <div className="row">
              <span>잠들 때 남는 카페인</span>
              <span className="tag">수면 방해 주의</span>
            </div>
            <p className="now">
              지금 마시면 23:00에{' '}
              <b>
                <CountUp to={52} from={20} wait={700} />
                mg
              </b>
              이 남아요
            </p>
            <small>안 마시면 20mg · 50mg 미만이면 잠에 영향이 적어요</small>
            <small>
              오늘 마감 17:00 · 마시면 오늘 160/125mg · <b>권고량 초과</b>
            </small>
          </div>
        </figure>
      </div>
    </div>
  )
}
