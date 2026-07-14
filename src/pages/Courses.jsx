import { useEffect, useState } from 'react'
import { getCourses } from '../services/courseService'
import { useDebounce } from '../hooks/useDebounce'
import CourseCard from '../components/CourseCard'
import Loader from '../components/Loader'
import { Link } from 'react-router-dom'

const NIVELES = ['', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

const PAGE_SIZE = 6

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [nivel, setNivel] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const debouncedSearch = useDebounce(search)

  useEffect(() => {
    setLoading(true)
    getCourses({ search: debouncedSearch, nivel })
      .then(setCourses)
      .catch((err) => console.error(err.message))
      .finally(() => setLoading(false))
  }, [debouncedSearch, nivel])

  useEffect(() => setPage(1), [debouncedSearch, nivel])

  const totalPages = Math.max(1, Math.ceil(courses.length / PAGE_SIZE))
  const paginated = courses.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="em-fade-in">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold text-em-blue mb-1">Nuestros cursos</h2>
          <p className="text-muted mb-0">Elige un curso y sigue avanzando en tu nivel de inglés.</p>
        </div>
      </div>

      {/* Buscador y filtros */}
      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0"><i className="bi bi-search"></i></span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Buscar curso (ej. Speaking, Gramática...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={nivel} onChange={(e) => setNivel(e.target.value)}>
            <option value="">Todos los niveles</option>
            {NIVELES.filter(Boolean).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : paginated.length === 0 ? (
        <div className="em-card p-5 text-center">
          <i className="bi bi-emoji-frown fs-1 text-em-blue mb-2"></i>
          <p className="text-muted mb-0">No encontramos cursos con esos filtros.</p>
        </div>
      ) : (
        <>
          {/* Cursos de gramática (hardcoded) */}
          <div className="row g-4 mb-4">
            <div className="col-md-6 col-lg-4">
              <div className="em-card h-100 em-fade-in">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                    alt="Gramática Básico"
                    className="w-100"
                    style={{ height: 180, objectFit: 'cover' }}
                  />
                  <span className="badge bg-em-yellow text-em-blue fw-semibold position-absolute top-0 end-0 m-3">Básico</span>
                </div>
                <div className="p-4">
                  <h5 className="fw-bold mb-2">Gramática Inglesa (A1-A2)</h5>
                  <p className="text-muted small mb-3">Domina las bases: tiempos verbales, preguntas, negativos y estructuras esenciales.</p>
                  <Link to="/gramatica/basic" className="btn btn-em-primary w-100">Ver curso</Link>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="em-card h-100 em-fade-in">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1517964603305-13f7f1a8ce6a?auto=format&fit=crop&w=800&q=80"
                    alt="Gramática Intermedio"
                    className="w-100"
                    style={{ height: 180, objectFit: 'cover' }}
                  />
                  <span className="badge bg-em-yellow text-em-blue fw-semibold position-absolute top-0 end-0 m-3">Intermedio</span>
                </div>
                <div className="p-4">
                  <h5 className="fw-bold mb-2">Gramática Inglesa (B1-B2)</h5>
                  <p className="text-muted small mb-3">Estructuras intermedias: modal verbs, tiempos compuestos, condicionales y más.</p>
                  <Link to="/gramatica/intermediate" className="btn btn-em-primary w-100">Ver curso</Link>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="em-card h-100 em-fade-in">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
                    alt="Gramática Avanzado"
                    className="w-100"
                    style={{ height: 180, objectFit: 'cover' }}
                  />
                  <span className="badge bg-em-yellow text-em-blue fw-semibold position-absolute top-0 end-0 m-3">Avanzado</span>
                </div>
                <div className="p-4">
                  <h5 className="fw-bold mb-2">Gramática Inglesa (C1-C2)</h5>
                  <p className="text-muted small mb-3">Precisión avanzada: voz pasiva, reported speech, relative clauses y estilo C2.</p>
                  <Link to="/gramatica/advanced" className="btn btn-em-primary w-100">Ver curso</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            {paginated.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>


          {totalPages > 1 && (
            <nav className="d-flex justify-content-center">
              <ul className="pagination">
                {Array.from({ length: totalPages }, (_, i) => (
                  <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  )
}
