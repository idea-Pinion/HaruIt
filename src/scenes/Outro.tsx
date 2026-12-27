import { QRCodeSVG } from 'qrcode.react'
import { delay } from '../components/anim'
import { Logo } from '../components/Logo'
import './Outro.css'

const SERVICE_URL = 'https://haruit.kr/'

const pills = [
  ['청소년 기준', '125mg · 8~10시간'],
  ['공부 맥락', '잠 · 공부 · 카페인'],
  ['행동 루프', '제안 → 목표 → 체크'],
]

export function Outro() {
  return (
    <div className="box">
      <div className="fin">
        <div>
          <p className="chip a" style={{ display: 'inline-block' }}>
            이제 직접 보여 드릴게요
          </p>
          <Logo start={50} />
          <p className="sum a" style={delay(140)}>
            공부하느라 줄인 잠을 카페인으로 메우지 않게,
            <br />
            <b>다음 주에 바꿀 행동 하나</b>를 찾아 줍니다.
          </p>
          <div className="pills">
            {pills.map(([name, text], i) => (
              <span key={name} className="a pop" style={delay(200 + i * 50)}>
                <b>{name}</b>
                {text}
              </span>
            ))}
          </div>
        </div>
        <div className="card qr a r" style={delay(120)}>
          <QRCodeSVG value={SERVICE_URL} size={220} fgColor="#26313B" bgColor="transparent" title="haruit.kr QR 코드" />
          <h3>haruit.kr</h3>
          <p>폰 카메라로 바로 써 보기</p>
          <a className="btn" href={SERVICE_URL} target="_blank" rel="noopener">
            하루잇 써보기
          </a>
        </div>
      </div>
    </div>
  )
}
