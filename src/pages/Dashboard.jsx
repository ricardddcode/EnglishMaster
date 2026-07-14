import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getEnrolledCourses } from '../services/courseService'
import { getResultsByUser } from '../services/examService'
import ProgressBar from '../components/ProgressBar'
import Loader from '../components/Loader'

export default function Dashboard() {
  const { profile, user } = useAuth()
  const [courses, setCourses] = useState([])
  const [nextExam, setNextExam] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activities, setActivities] = useState([])

  useEffect(() => {
    if (!user) return
    async function loadData() {
      try {
        const enrolled = await getEnrolledCourses(user.id)
        setCourses(enrolled || [])

        const results = await getResultsByUser(user.id)
        setActivities((results || []).slice(0, 5))
        setNextExam(results?.find((r) => !r.nota) || null)
      } catch (err) {
        console.error('Error cargando dashboard:', err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [user])

  if (loading) return <Loader />

  const progresoGeneral =
    courses.length > 0
      ? Math.round(courses.reduce((acc, c) => acc + (c.porcentaje || 0), 0) / courses.length)
      : 0

  return (
    <div className="em-fade-in">
      {/* Bienvenida */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-em-blue mb-1">
            ¡Hola, {profile?.nombre?.split(' ')[0] || 'estudiante'}! 👋
          </h2>
          <p className="text-muted mb-0">Este es tu resumen de aprendizaje.</p>
        </div>
        <span className="badge bg-em-yellow text-em-blue fs-6 px-3 py-2 rounded-pill">
          Nivel: {profile?.nivel || 'A1'}
        </span>
      </div>

      {/* Tarjetas resumen */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="em-card p-4 h-100">
            <i className="bi bi-graph-up-arrow text-em-blue fs-3"></i>
            <h6 className="fw-bold mt-2">Progreso general</h6>
            <ProgressBar percentage={progresoGeneral} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="em-card p-4 h-100">
            <i className="bi bi-fire text-em-yellow fs-3"></i>
            <h6 className="fw-bold mt-2">Racha de estudio</h6>
            <p className="fs-4 fw-bold mb-0">{profile?.racha_dias || 0} días 🔥</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="em-card p-4 h-100">
            <i className="bi bi-award text-em-blue fs-3"></i>
            <h6 className="fw-bold mt-2">XP acumulado</h6>
            <p className="fs-4 fw-bold mb-0">{profile?.xp || 0} XP</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Cursos inscritos */}
        <div className="col-lg-7">
          <div className="em-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Mis cursos</h5>
              <Link to="/cursos" className="small text-em-blue fw-semibold text-decoration-none">
                Ver todos
              </Link>
            </div>
            {courses.length === 0 ? (
              <p className="text-muted small">Aún no te has inscrito a ningún curso. ¡Explora los cursos disponibles!</p>
            ) : (
              courses.map((c) => (
                <div key={c.curso_id} className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span className="fw-semibold">{c.cursos?.titulo}</span>
                    <span className="text-muted small">{c.porcentaje || 0}%</span>
                  </div>
                  <ProgressBar percentage={c.porcentaje || 0} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Próximo examen + últimas actividades */}
        <div className="col-lg-5">
          <div className="em-card p-4 mb-4">
            <h5 className="fw-bold mb-3">Próximo examen</h5>
            {nextExam ? (
              <div>
                <p className="mb-1 fw-semibold">{nextExam.examenes?.titulo}</p>
                <Link to={`/examen/${nextExam.examen_id}`} className="btn btn-em-primary btn-sm">
                  Presentar examen
                </Link>
              </div>
            ) : (
              <p className="text-muted small mb-0">No tienes exámenes pendientes por ahora.</p>
            )}
          </div>

          <div className="em-card p-4">
            <h5 className="fw-bold mb-3">Últimas actividades</h5>
            {activities.length === 0 ? (
              <p className="text-muted small mb-0">Todavía no hay actividad reciente.</p>
            ) : (
              <ul className="list-unstyled mb-0">
                {activities.map((a) => (
                  <li key={a.id} className="d-flex justify-content-between border-bottom py-2 small">
                    <span>{a.examenes?.titulo || 'Examen'}</span>
                    <span className="fw-semibold text-em-blue">{a.nota}/100</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
