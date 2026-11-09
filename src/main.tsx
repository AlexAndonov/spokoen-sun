import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Both families include Cyrillic; Fraunces and Figtree did not.
import '@fontsource-variable/literata/opsz.css'
import '@fontsource-variable/literata/opsz-italic.css'
import '@fontsource-variable/onest/wght.css'
import './index.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
