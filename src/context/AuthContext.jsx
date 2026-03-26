import { createContext, useState, useCallback } from 'react'

// Exportamos el contexto para que useAuth.js pueda consumirlo
export const AuthContext = createContext(null)

// Credenciales de demo (en producción vendrían de una API real)
const DEMO_USER = {
  email:    'admin@simplecoffee.com',
  password: 'cafe123',
  nombre:   'Stiven Mora',
  rol:      'admin',
}

/**
 * AuthProvider
 * ─────────────────────────────────────────────────────────────
 * Envuelve la aplicación y provee el contexto de autenticación.
 * El estado y la lógica se inicializan en useAuth.js;
 * este componente solo actúa como proveedor del contexto.
 *
 * Uso:
 *   const auth = useAuthLogic()          // en main.jsx
 *   <AuthProvider value={auth}>...</AuthProvider>
 */
export function AuthProvider({ children, value }) {
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * useAuthLogic
 * ─────────────────────────────────────────────────────────────
 * Hook interno que construye el estado y las funciones de auth.
 * Es importado SOLO por main.jsx para inicializar el contexto.
 * Los componentes consumen auth a través de useAuth.js.
 *
 * Retorna: { user, loading, error, login, logout, clearError }
 */
export function useAuthLogic() {
  // Intentamos recuperar la sesión guardada en sessionStorage
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('sc_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  // ── LOGIN ──────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)

    // Simulamos latencia de red (900ms)
    await new Promise(resolve => setTimeout(resolve, 900))

    if (
      email.trim().toLowerCase() === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      const userData = {
        email:  DEMO_USER.email,
        nombre: DEMO_USER.nombre,
        rol:    DEMO_USER.rol,
      }
      sessionStorage.setItem('sc_user', JSON.stringify(userData))
      setUser(userData)
      setLoading(false)
      return { ok: true }
    }

    const msg = 'Correo o contraseña incorrectos.'
    setError(msg)
    setLoading(false)
    return { ok: false, error: msg }
  }, [])

  // ── LOGOUT ─────────────────────────────────────────────────
  const logout = useCallback(() => {
    sessionStorage.removeItem('sc_user')
    setUser(null)
    setError(null)
  }, [])

  // ── CLEAR ERROR ────────────────────────────────────────────
  const clearError = useCallback(() => setError(null), [])

  return { user, loading, error, login, logout, clearError }
}
