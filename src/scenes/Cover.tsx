import { delay } from '../components/anim'
import { Logo } from '../components/Logo'
import { t } from '../i18n'
import './Cover.css'

export function Cover() {
  return (
    <div className="box center">
      <p className="chip a">{t.cover.chip}</p>
      <Logo start={60} />
      {t.reading && (
        <p className="reading a" style={delay(180)}>
          {t.reading}
        </p>
      )}
      <p className="lead a" style={delay(200)}>
        {t.cover.lead}
      </p>
      <p className="lead2 a" style={delay(260)}>
        {t.cover.lead2}
      </p>
      <p className="team a" style={delay(320)}>
        {t.cover.team}
      </p>
      <p className="cue a fade" style={delay(420)}>
        {t.cover.cue}
      </p>
    </div>
  )
}
