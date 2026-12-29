import { QRCodeSVG } from 'qrcode.react'
import { delay } from '../components/anim'
import { Logo } from '../components/Logo'
import { t } from '../i18n'
import './Outro.css'

const SERVICE_URL = 'https://haruit.kr/'

export function Outro() {
  return (
    <div className="box">
      <div className="fin">
        <div>
          <p className="chip a" style={{ display: 'inline-block' }}>
            {t.outro.chip}
          </p>
          <Logo start={50} />
          {t.reading && (
            <p className="reading a" style={delay(120)}>
              {t.reading}
            </p>
          )}
          <p className="sum a" style={delay(140)}>
            {t.outro.summary}
          </p>
          <div className="pills">
            {t.outro.pills.map(([name, text], i) => (
              <span key={name} className="a pop" style={delay(200 + i * 50)}>
                <b>{name}</b>
                {text}
              </span>
            ))}
          </div>
        </div>
        <div className="card qr a r" style={delay(120)}>
          <QRCodeSVG value={SERVICE_URL} size={220} fgColor="#26313B" bgColor="transparent" title={t.outro.qrTitle} />
          <h3>haruit.kr</h3>
          <p>{t.outro.qrNote}</p>
          <a className="btn" href={SERVICE_URL} target="_blank" rel="noopener">
            {t.outro.button}
          </a>
        </div>
      </div>
    </div>
  )
}
