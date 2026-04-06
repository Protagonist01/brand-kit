import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BrandKit from './BrandKit.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrandKit />
  </StrictMode>,
)
