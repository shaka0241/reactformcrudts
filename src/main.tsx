import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// React monta la aplicación dentro del elemento #root definido en index.html.
// El ! indica a TypeScript que esperamos que ese elemento exista.
// StrictMode activa comprobaciones adicionales durante el desarrollo.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
