import  { useState } from 'react'

function Card({ nombre, imagen, precio, calificación, votos, popular, disponible }) {
  const [imgError, setImgError] = useState(false)

  const fallbackImg = `https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop&q=80`

  return (
    <article className={`coffee-card ${!disponible ? 'card-unavailable' : ''}`}>
     
      <div className="card-image-wrapper">
        <img
          src={imgError ? fallbackImg : imagen}
          alt={nombre}
          loading="lazy"
          onError={() => setImgError(true)}
        />
        {popular && (
          <span className="tag-popular">★ POPULAR</span>
        )}
      </div>

      
      <div className="card-body">
        
        <div className="card-header">
          <h3 className="card-name">{nombre}</h3>
          <span className="card-price">{precio || 'N/A'}</span>
        </div>

        
        <div className="card-footer">
          <div className="card-rating">
            {calificación ? (
              <>
                <span className="star">★</span>
                <span className="rating-value">{calificación}</span>
                <span className="rating-votes">({votos ? votos.toLocaleString() : 0} votos)</span>
              </>
            ) : (
              <span className="no-rating">Aún no hay valoraciones</span>
            )}
          </div>

          <span className={`availability ${disponible ? 'avail-yes' : 'avail-no'}`}>
            {disponible ? 'Disponible' : 'Agotado'}
          </span>
        </div>
      </div>
    </article>
  )
}

export default Card