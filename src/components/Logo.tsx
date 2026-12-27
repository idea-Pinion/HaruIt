import { delay } from './anim'

export function Logo({ start = 0 }: { start?: number }) {
  return (
    <div className="logo">
      <svg className="a pop" style={delay(start)} viewBox="0 0 64 64" aria-hidden="true">
        <g fill="none" stroke="#4ECB96" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M34 54H16a9 9 0 0 1-9-9V21a9 9 0 0 1 9-9h27a9 9 0 0 1 9 9v11" />
          <path d="M19 6v11M40 6v11" />
        </g>
        <circle cx="47" cy="47" r="14" fill="#4ECB96" />
        <path d="M40.5 47.5l4.5 4.5 8.5-9" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h1 aria-label="하루잇">
        {['하', '루', '잇'].map((char, i) => (
          <span key={char} style={delay(start + 50 + i * 55)}>
            {char}
          </span>
        ))}
      </h1>
    </div>
  )
}
