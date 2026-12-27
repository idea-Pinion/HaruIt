import { delay } from '../components/anim'
import { Title } from '../components/Title'
import './Difference.css'

const rows = [
  { key: '보는 범위', others: '수면 · 공부 · 카페인을 따로', strong: '하루 단위로 연결', rest: '해서' },
  { key: '판단 기준', others: '대부분 성인 기준', strong: '청소년 기준', rest: ' 카페인 125mg · 수면 8~10시간' },
  { key: '공부 맥락', others: '공부하느라 줄인 잠은 안 보임', strong: '공부 시간까지', rest: ' 함께 기록' },
  { key: '마무리', others: '기록과 그래프', strong: '행동 하나', rest: '를 정해 매일 체크' },
  { key: '이용', others: '영어 · 유료가 많음', strong: '한국어 · 무료', rest: ' · 설치 없는 웹' },
]

export function Difference() {
  return (
    <div className="box">
      <p className="kick a">차이점</p>
      <Title>기록하는 앱은 많습니다. 하루잇은 연결합니다</Title>
      <div className="tbl">
        <div className="tr th a fade" style={delay(40)}>
          <span className="k" />
          <span className="o">저희가 찾아본 앱들</span>
          <span className="h">하루잇</span>
        </div>
        {rows.map((row, i) => (
          <div key={row.key} className="card tr a r" style={delay(80 + i * 50)}>
            <span className="k">{row.key}</span>
            <span className="o">{row.others}</span>
            <span className="h">
              <span>
                <b>{row.strong}</b>
                {row.rest}
              </span>
            </span>
          </div>
        ))}
      </div>
      <p className="note a fade" style={delay(340)}>
        잠들 때 남는 카페인을 알려 주는 앱은 이미 있어요. 하루잇은 거기에 청소년 기준, 공부, 다음 행동을 이었습니다.
      </p>
    </div>
  )
}
