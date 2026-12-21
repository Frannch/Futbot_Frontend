import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import App from './App.jsx'
import { AuthProvider } from '../core/context/authContext.js'
import { WebSocketProvider } from '../services/websocket.jsx'
import Amistosos from '../features/amistosos/pages/AmistososPage.jsx'
import TemporizadorDemo from '../features/amistosos/pages/TemporizadorDemo.jsx'
import SelectorAmistosoDemo from '../features/amistosos/pages/SelectorAmistosoDemo.jsx'

const demo = new URLSearchParams(window.location.search).get('demo')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <WebSocketProvider>
        {demo === 'amistosos' ? <Amistosos /> : null}
        {demo === 'temporizador' ? <TemporizadorDemo /> : null}
        {demo === 'selector' ? <SelectorAmistosoDemo /> : null}
        {!demo ? <App /> : null}
      </WebSocketProvider>
    </AuthProvider>
  </StrictMode>,
)
