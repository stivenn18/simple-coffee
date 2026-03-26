import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider, useAuthLogic } from './context/AuthContext.jsx'
import './index.css'

/**
 * Root
 * ─────────────────────────────────────────────────────────────
 * Componente raíz que inicializa el estado de auth con useAuthLogic
 * y lo provee al árbol completo a través de AuthProvider.
 * Separar esto de main() permite que useAuthLogic tenga
 * acceso al ciclo de vida de React normalmente.
 */
function Root() {
  const auth = useAuthLogic()

  return (
    <AuthProvider value={auth}>
      <App />
    </AuthProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
