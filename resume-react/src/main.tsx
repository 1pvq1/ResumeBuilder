// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { ColorModeProvider } from "./context/ColorModeContext";


import "./styles/cyber.css";


createRoot(document.getElementById('root')!).render(
  <ColorModeProvider>
    <App />
  </ColorModeProvider>


  // <StrictMode>
  //   <App />
  // </StrictMode>,
)
