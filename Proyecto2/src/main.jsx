import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Maqueta from "./Maqueta.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Maqueta/>
  </StrictMode>,
)
