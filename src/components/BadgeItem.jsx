// Muestra una insignia obtenida por el usuario
export default function BadgeItem({ badge }) {
  return (
    <div className="text-center">
      <div className="em-badge-icon mx-auto mb-2">
        <i className={`bi ${badge.icono || 'bi-award'}`}></i>
      </div>
      <p className="small fw-semibold mb-0">{badge.nombre}</p>
    </div>
  )
}
