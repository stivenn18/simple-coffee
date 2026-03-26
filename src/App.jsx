import { useState, useEffect, useMemo } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import FilterBar from './components/FilterBar'
import List from './components/List'
import Login from './pages/Login'
import useAuth from './hooks/useAuth'

export const API_URL =
  'https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json'

function App() {
  const { user, isAuthenticated, logout } = useAuth()

  const [coffees, setCoffees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [filter,  setFilter]  = useState('all')

  useEffect(() => {
    // Solo cargamos datos si hay sesión activa
    if (!isAuthenticated) return

    const controller = new AbortController()

    const fetchCoffees = async () => {
      try {
        setLoading(true)
        setError(null)
        const timeoutId = setTimeout(() => controller.abort(), 5000)
        const response  = await fetch(API_URL, { signal: controller.signal })
        clearTimeout(timeoutId)
        if (!response.ok) throw new Error('HTTP error!')
        const data = await response.json()
        setCoffees(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('No se pudieron cargar los datos del café. Inténtelo de nuevo más tarde.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCoffees()
    return () => controller.abort()
  }, [isAuthenticated])

  const filteredCoffees = useMemo(() => {
    switch (filter) {
      case 'available': return coffees.filter(c => c.available)
      case 'sold-out':  return coffees.filter(c => !c.available)
      default:          return coffees
    }
  }, [coffees, filter])

  // ── Si no hay sesión, mostramos Login ─────────────────────
  if (!isAuthenticated) {
    return (
      <>
        <Login />
        <SpeedInsights />
      </>
    )
  }

  // ── Catálogo ───────────────────────────────────────────────
  return (
    <div className="app">
      <header className="hero">
        <p className="hero-eyebrow">Selección Artesanal</p>
        <h1 className="hero-title">
          Nuestros mejores<br /><em>cafés elegidos</em>
        </h1>
        <p className="hero-subtitle">
          Provenientes de las regiones cafeteras más celebradas del mundo,
          tostados a la perfección para cada paladar.
        </p>

        {/* Bienvenida + logout */}
        <div className="user-bar">
          <span className="user-greeting">👋 Hola, <strong>{user.nombre}</strong></span>
          <button className="logout-btn" onClick={logout}>Cerrar sesión</button>
        </div>
      </header>

      <main className="main-content">
        {error ? (
          <div className="content-card">
            <p className="fetch-error">⚠ {error}</p>
          </div>
        ) : (
          <div className="content-card">
            <FilterBar activeFilter={filter} onFilterChange={setFilter} />
            <List
              coffees={filteredCoffees}
              loading={loading}
              filter={filter}
              onClearFilter={() => setFilter('all')}
            />
          </div>
        )}
      </main>

      <footer className="footer">
        Hecho con <span>♥</span> para devChallenges.io — Simple Coffee Listing
      </footer>

      <SpeedInsights />
    </div>
  )
}

export default App
