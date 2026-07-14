import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container section-py text-center">
      <h1 className="display-3 fw-bold text-em-blue">404</h1>
      <p className="text-muted mb-4">La página que buscas no existe o fue movida.</p>
      <Link to="/" className="btn btn-em-primary">Volver al inicio</Link>
    </div>
  )
}
