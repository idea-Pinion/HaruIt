import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/jua'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/motion.css'
import './styles/common.css'
import './styles/ja.css'
import App from './App'
import { isJa, t } from './i18n'

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js')
}

document.documentElement.lang = t.htmlLang
if (isJa) await import('./fonts.ja')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
