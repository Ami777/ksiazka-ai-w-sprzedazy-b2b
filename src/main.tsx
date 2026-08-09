import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './interface.css'
import App from './App.tsx'
import './book-styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
