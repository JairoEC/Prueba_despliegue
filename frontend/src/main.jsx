import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Contacto from './component/Contacto.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Contacto />
  </StrictMode>,
)
