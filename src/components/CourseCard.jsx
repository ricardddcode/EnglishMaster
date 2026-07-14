import { Link } from 'react-router-dom'

// Tarjeta de curso reutilizada en Landing, Cursos y Dashboard
export default function CourseCard({ course }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="em-card h-100 em-fade-in">
        <div className="position-relative">
          <img
            src={course.imagen_url || `https://source.unsplash.com/random/400x220?english,study&sig=${course.id}`}
            alt={course.titulo}
            className="w-100"
            style={{ height: 180, objectFit: 'cover' }}
          />
          <span className="badge bg-em-yellow text-em-blue fw-semibold position-absolute top-0 end-0 m-3">
            {course.nivel}
          </span>
        </div>
        <div className="p-4">
          <h5 className="fw-bold mb-2">{course.titulo}</h5>
          <p className="text-muted small mb-3">{course.descripcion}</p>
          <div className="d-flex justify-content-between text-muted small mb-3">
            <span><i className="bi bi-journal-text me-1"></i>{course.cantidad_lecciones} lecciones</span>
            <span><i className="bi bi-clock me-1"></i>{course.duracion}</span>
          </div>
          <Link to={`/cursos/${course.id}`} className="btn btn-em-primary w-100">
            Ver curso
          </Link>
        </div>
      </div>
    </div>
  )
}
