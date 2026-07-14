// Barra de progreso reutilizable (cursos, lecciones, exámenes)
export default function ProgressBar({ percentage = 0, label }) {
  const safeValue = Math.min(100, Math.max(0, percentage))
  return (
    <div>
      {label && (
        <div className="d-flex justify-content-between small mb-1">
          <span className="text-muted">{label}</span>
          <span className="fw-semibold text-em-blue">{safeValue}%</span>
        </div>
      )}
      <div className="em-progress">
        <div className="em-progress-bar" style={{ width: `${safeValue}%` }}></div>
      </div>
    </div>
  )
}
