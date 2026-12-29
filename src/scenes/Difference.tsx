import { delay } from '../components/anim'
import { Title } from '../components/Title'
import { t } from '../i18n'
import './Difference.css'

export function Difference() {
  return (
    <div className="box">
      <p className="kick a">{t.difference.kick}</p>
      <Title>{t.difference.title}</Title>
      <div className="tbl">
        <div className="tr th a fade" style={delay(40)}>
          <span className="k" />
          <span className="o">{t.difference.others}</span>
          <span className="h">{t.difference.brand}</span>
        </div>
        {t.difference.rows.map((row, i) => (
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
        {t.difference.note}
      </p>
    </div>
  )
}
