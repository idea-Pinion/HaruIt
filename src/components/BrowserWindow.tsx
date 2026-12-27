import type { ReactNode } from 'react'

export function BrowserWindow({ children }: { children: ReactNode }) {
  return (
    <div className="win">
      <div className="bar">
        <i />
        <i />
        <i />
      </div>
      {children}
    </div>
  )
}
