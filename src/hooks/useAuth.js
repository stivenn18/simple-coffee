import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

/**
 * useAuth
 * ─────────────────────────────────────────────────────────────
 * Hook público para consumir el contexto de autenticación.
 * Extrae y expone login, logout y el estado del usuario
 * para que cualquier componente lo use sin tocar AuthContext.
 *
 * Uso:
 *   const { user, login, logout, loading, error } = useAuth()
 *
 * Lanza error si se usa fuera de <AuthProvider>.
 */
function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth debe usarse dentro de un <AuthProvider>. ' +
      'Asegúrate de que main.jsx envuelva la app con <AuthProvider>.'
    )
  }

  const { user, loading, error, login, logout, clearError } = context

  // ── Helpers derivados ──────────────────────────────────────
  const isAuthenticated = Boolean(user)
  const isAdmin         = user?.rol === 'admin'

  return {
    // Estado
    user,
    loading,
    error,
    isAuthenticated,
    isAdmin,

    // Acciones
    login,
    logout,
    clearError,
  }
}

export default useAuth
