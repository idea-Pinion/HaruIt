import type { CSSProperties } from 'react'

/** 단어가 마스크 안에서 하나씩 올라오는 제목 */
export function Title({ children, className }: { children: string; className?: string }) {
  return (
    <h2 className={className} aria-label={children}>
      {children.split(' ').map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ '--i': i } as CSSProperties}>{word}</span>
          </span>{' '}
        </span>
      ))}
    </h2>
  )
}
