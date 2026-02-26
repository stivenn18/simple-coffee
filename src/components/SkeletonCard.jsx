

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="sk sk-image" />
      <div className="sk-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
          <div className="sk sk-line sk-lg" />
          <div className="sk sk-line sk-sm" />
        </div>
        <div className="sk-footer">
          <div className="sk sk-line sk-md" style={{ height: '11px' }} />
          <div className="sk sk-line sk-sm" style={{ height: '11px' }} />
        </div>
      </div>
    </div>
  )
}

export default SkeletonCard