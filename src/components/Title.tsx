import type { CSSProperties } from 'react'
import { t } from '../i18n'

/** 단어가 마스크 안에서 하나씩 올라오는 제목 */
export function Title({ children, className }: { children: string; className?: string }) {
  return (
    <h2 className={className} aria-label={children.split(t.titleSeparator).join(t.titleJoiner)}>
      {children.split(t.titleSeparator).map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ '--i': i } as CSSProperties}>{word}</span>
          </span>
          {t.titleJoiner}
        </span>
      ))}
    </h2>
  )
}
