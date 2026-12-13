import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import book from './assets/book.jpg'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
