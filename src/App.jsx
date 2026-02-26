import  { useState, useEffect, useMemo } from 'react'
import FilterBar from './components/FilterBar'
import List from './components/List'

export const API_URL = "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"

function App() {
  const [coffees, setCoffees] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const controller = new AbortController()

    const fetchCoffees = async () => {
      try {
        setLoading(true)
        const timeoutId = setTimeout(() => controller.abort(), 5000)
        const response = await fetch(API_URL, { signal: controller.signal })
        clearTimeout(timeoutId)
        if (!response.ok) throw new Error(`HTTP error!`)
        const data = await response.json()
        // Forzamos todos como no disponibles para poder demostrar el Empty State
        // cuando el usuario filtra por "Disponible ahora"
        const dataWithNoneAvailable = data.map(c => ({ ...c, available: false }))
        setCoffees(dataWithNoneAvailable)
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
  }, [])

  const filteredCoffees = useMemo(() => {
    switch (filter) {
      case 'available': return coffees.filter(c => c.available)
      case 'sold-out':  return coffees.filter(c => !c.available)
      default:          return coffees
    }
  }, [coffees, filter])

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
      </header>

      <main className="main-content">
        <div className="content-card">
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
          <List
            coffees={filteredCoffees}
            loading={loading}
            filter={filter}
            onClearFilter={() => setFilter('all')}
          />
        </div>
      </main>

      <footer className="footer">
        Hecho con <span>♥</span> para devChallenges.io — Simple Coffee Listing
      </footer>
    </div>
  )
}

export default App