import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/jua'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/motion.css'
import './styles/common.css'
import App from './App'

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
