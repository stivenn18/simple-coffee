

const FILTERS = [
  { value: 'all',       label: 'Todos los productos' },
  { value: 'available', label: 'Disponible ahora' },
  { value: 'sold-out',  label: 'Agotada' },
]

function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filtrar productos de café">
      <span className="filter-label">Espectáculo:</span>
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`filter-btn ${activeFilter === value ? 'active' : ''}`}
          onClick={() => onFilterChange(value)}
          aria-pressed={activeFilter === value}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default FilterBar