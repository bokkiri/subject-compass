import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { content } from './data'

console.log(
  `%c${content.appName}%c\n${content.copyright}\n원본: https://bokkiri.github.io/subject-compass/`,
  'font-size:14px;font-weight:700;color:#58a700',
  'font-size:12px;color:#4b4b4b',
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
