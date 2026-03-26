import { useState } from 'react'
import useAuth from '../hooks/useAuth'

/**
 * Login
 * ─────────────────────────────────────────────────────────────
 * Pantalla de inicio de sesión.
 * Usa useAuth() para acceder a login(), loading y error
 * sin conocer los detalles internos de AuthContext.
 *
 * Credenciales de demo:
 *   Email:    admin@simplecoffee.com
 *   Password: cafe123
 */
function Login() {
  const { login, loading, error, clearError } = useAuth()

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  // Actualiza el campo correspondiente y limpia errores previos
  function handleChange(e) {
    clearError()
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) return
    await login(form.email, form.password)
    // Si login es exitoso, App.jsx detecta user !== null y renderiza el catálogo
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* ── Cabecera ── */}
        <div className="login-header">
          <span className="login-icon">☕</span>
          <h1 className="login-title">Simple Coffee</h1>
          <p className="login-subtitle">Inicia sesión para acceder al catálogo</p>
        </div>

        {/* ── Formulario ── */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>

          {/* Email */}
          <div className="field-group">
            <label className="field-label" htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              className={`field-input ${error ? 'field-input--error' : ''}`}
              placeholder="admin@simplecoffee.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={loading}
              required
            />
          </div>

          {/* Password */}
          <div className="field-group">
            <label className="field-label" htmlFor="password">Contraseña</label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className={`field-input ${error ? 'field-input--error' : ''}`}
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                disabled={loading}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Mensaje de error */}
          {error && (
            <p className="login-error" role="alert">
              ⚠ {error}
            </p>
          )}

          {/* Botón submit */}
          <button
            type="submit"
            className="login-btn"
            disabled={loading || !form.email || !form.password}
          >
            {loading ? (
              <span className="login-spinner" aria-label="Cargando..." />
            ) : (
              'Entrar'
            )}
          </button>
        </form>

        {/* ── Credenciales de demo ── */}
        <div className="login-demo">
          <p className="login-demo-title">Credenciales de prueba</p>
          <code className="login-demo-code">admin@simplecoffee.com</code>
          <code className="login-demo-code">cafe123</code>
        </div>

      </div>
    </div>
  )
}

export default Login
