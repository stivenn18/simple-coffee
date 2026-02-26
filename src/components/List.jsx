
import Card from './Card'
import SkeletonCard from './SkeletonCard'

function List({ coffees, loading, filter, onClearFilter }) {

  
  if (loading) {
    return (
      <div className="coffee-grid">
        {Array.from({ length: 9 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

 
  if (coffees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">☕</div>
        <h3 className="empty-title">Nada preparándose aquí</h3>
        <p className="empty-desc">
          {filter === 'available'
            ? 'Todos nuestros cafés están agotados por ahora. ¡Pronto habrá más!'
            : 'No se encontraron productos en el catálogo.'}
        </p>
        {filter !== 'all' && (
          <button className="empty-cta" onClick={onClearFilter}>
            Ver todos los productos
          </button>
        )}
      </div>
    )
  }

  
  return (
    <div className="coffee-grid">
      {coffees.map((coffee) => (
        <Card
          key={coffee.id}
          nombre={coffee.name}
          imagen={coffee.image}
          precio={coffee.price}
          calificación={coffee.rating}
          votos={coffee.votes}
          popular={coffee.popular}
          disponible={coffee.available}
        />
      ))}
    </div>
  )
}

export default List