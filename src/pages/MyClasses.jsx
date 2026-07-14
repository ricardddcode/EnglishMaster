import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyClasses, getClassCourses, joinClassByCode } from '../services/classService'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import Loader from '../components/Loader'

// Vista del estudiante: sus clases y los cursos que su profesor/admin
// le asignó dentro de cada una, además de un formulario para unirse
// a una nueva clase usando el código de acceso.
export default function MyClasses() {
  const { profile, user, loading: authLoading, profileError } = useAuth()
  const toast = useToast()
  const [classes, setClasses] = useState([])
  const [coursesByClass, setCoursesByClass] = useState({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [code, setCode] = useState('')
  const [joining, setJoining] = useState(false)

  useEffect(() => {
    // Todavía se está resolviendo la sesión: espera antes de decidir nada.
    if (authLoading) return

    // Ya se resolvió la sesión pero no hay perfil (por ejemplo, falló su
    // creación): no te quedes cargando para siempre, muestra el problema.
    if (!profile) {
      setLoading(false)
      return
    }

    setLoading(true)
    setLoadError(null)
    getMyClasses(profile.id)
      .then(async (rows) => {
        setClasses(rows)
        const entries = await Promise.all(
          rows.map(async (r) => [r.clase.id, await getClassCourses(r.clase.id)])
        )
        setCoursesByClass(Object.fromEntries(entries))
      })
      .catch((err) => {
        setLoadError(err.message)
        toast.error(err.message)
      })
      .finally(() => setLoading(false))
  }, [profile, authLoading])

  async function handleJoin(e) {
    e.preventDefault()
    if (!code.trim() || !profile) return
    setJoining(true)
    try {
      await joinClassByCode(profile.id, code)
      toast.success('Te uniste a la clase correctamente')
      setCode('')
      setLoading(true)
      const rows = await getMyClasses(profile.id)
      setClasses(rows)
      const entries = await Promise.all(
        rows.map(async (r) => [r.clase.id, await getClassCourses(r.clase.id)])
      )
      setCoursesByClass(Object.fromEntries(entries))
    } catch (err) {
      toast.error(err.message || 'No se pudo unir a la clase')
    } finally {
      setJoining(false)
      setLoading(false)
    }
  }

  if (authLoading || loading) return <Loader />

  if (!user) {
    return (
      <div className="em-card text-center py-5">
        <i className="bi bi-lock fs-1 text-em-blue"></i>
        <p className="text-muted mt-3 mb-0">Inicia sesión para ver tus clases.</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="em-card text-center py-5">
        <i className="bi bi-exclamation-triangle fs-1 text-warning"></i>
        <p className="fw-semibold mt-3 mb-1">No pudimos cargar tu perfil</p>
        <p className="text-muted mb-3">{profileError || 'Intenta recargar la página o vuelve a iniciar sesión.'}</p>
        <button className="btn btn-em-primary" onClick={() => window.location.reload()}>
          <i className="bi bi-arrow-clockwise me-1"></i>Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="em-fade-in">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-em-blue mb-1">Mis clases</h2>
          <p className="text-muted mb-0">Cursos y grupos que tu profesor te asignó.</p>
        </div>
        <form className="d-flex gap-2" onSubmit={handleJoin}>
          <input
            className="form-control"
            placeholder="Código de clase"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ maxWidth: 180 }}
          />
          <button className="btn btn-em-primary text-nowrap" type="submit" disabled={joining}>
            <i className="bi bi-box-arrow-in-right me-1"></i>Unirme
          </button>
        </form>
      </div>

      {loadError ? (
        <div className="em-card text-center py-5">
          <i className="bi bi-exclamation-triangle fs-1 text-warning"></i>
          <p className="text-muted mt-3 mb-0">{loadError}</p>
        </div>
      ) : classes.length === 0 ? (
        <div className="em-card text-center py-5">
          <i className="bi bi-mortarboard fs-1 text-em-blue"></i>
          <p className="text-muted mt-3 mb-0">Aún no perteneces a ninguna clase. Pídele el código a tu profesor.</p>
        </div>
      ) : (
        <div className="row g-4">
          {classes.map((row) => {
            const clase = row.clase
            const courses = coursesByClass[clase.id] || []
            return (
              <div className="col-lg-6" key={clase.id}>
                <div className="em-card h-100">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">{clase.nombre}</h5>
                    <span className="badge bg-em-yellow text-em-blue">{clase.nivel}</span>
                  </div>
                  <p className="text-muted small mb-3">
                    Profesor: {clase.profesor?.nombre || 'Sin asignar'}
                  </p>

                  {courses.length === 0 ? (
                    <p className="text-muted small mb-0">Tu profesor aún no ha asignado cursos en esta clase.</p>
                  ) : (
                    <ul className="list-group list-group-flush">
                      {courses.map((cc) => (
                        <li key={cc.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                          <div>
                            <p className="fw-semibold mb-0 small">{cc.curso?.titulo}</p>
                            {cc.fecha_limite && (
                              <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>
                                Fecha límite: {new Date(cc.fecha_limite).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          <Link className="btn btn-sm btn-em-outline" to={`/cursos/${cc.curso?.id}`}>
                            Ver curso
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
