import { useLocation, useNavigate } from 'react-router-dom'

export default function ExamResults() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state) {
    return (
      <div className="text-center">
        <p className="text-muted">No hay resultados para mostrar.</p>
        <button className="btn btn-em-primary" onClick={() => navigate('/dashboard')}>Ir al dashboard</button>
      </div>
    )
  }

  const { nota, correctas, incorrectas, tiempoSegundos, total } = state
  const minutos = Math.floor(tiempoSegundos / 60)
  const segundos = tiempoSegundos % 60
  const aprobado = nota >= 60

  return (
    <div className="em-fade-in text-center" style={{ maxWidth: 520, margin: '0 auto' }}>
      <div className="em-card p-5">
        <div className="em-badge-icon mx-auto mb-3" style={{ width: 90, height: 90, fontSize: '2.2rem' }}>
          <i className={`bi ${aprobado ? 'bi-trophy' : 'bi-emoji-neutral'}`}></i>
        </div>
        <h2 className="fw-bold text-em-blue mb-1">{aprobado ? '¡Felicidades!' : 'Sigue practicando'}</h2>
        <p className="text-muted mb-4">Este es el resumen de tu examen.</p>

        <h1 className="display-4 fw-bold text-em-blue mb-4">{nota}<span className="fs-4 text-muted">/100</span></h1>

        <div className="row g-3 mb-4">
          <div className="col-4">
            <p className="text-muted small mb-0">Correctas</p>
            <p className="fw-bold text-success fs-5">{correctas}</p>
          </div>
          <div className="col-4">
            <p className="text-muted small mb-0">Incorrectas</p>
            <p className="fw-bold text-danger fs-5">{incorrectas}</p>
          </div>
          <div className="col-4">
            <p className="text-muted small mb-0">Tiempo</p>
            <p className="fw-bold text-em-blue fs-5">{minutos}m {segundos}s</p>
          </div>
        </div>

        <p className="text-muted small mb-4">Total de preguntas: {total}</p>

        <button className="btn btn-em-primary w-100" onClick={() => navigate('/dashboard')}>
          Volver al dashboard
        </button>
      </div>
    </div>
  )
}
