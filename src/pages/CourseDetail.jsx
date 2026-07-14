import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCourseById, enrollInCourse, getEnrolledCourses } from '../services/courseService'
import { getLessonsByCourse, getCompletedLessons } from '../services/lessonService'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import ProgressBar from '../components/ProgressBar'
import Loader from '../components/Loader'

export default function CourseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [course, setCourse] = useState(null)
  const [lessons, setLessons] = useState([])
  const [completedIds, setCompletedIds] = useState([])
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [courseData, lessonsData, enrolledCourses, completed] = await Promise.all([
          getCourseById(id),
          getLessonsByCourse(id),
          user ? getEnrolledCourses(user.id) : Promise.resolve([]),
          user ? getCompletedLessons(user.id, id) : Promise.resolve([])
        ])
        setCourse(courseData)
        setLessons(lessonsData || [])
        setIsEnrolled(enrolledCourses.some((c) => c.curso_id === id))
        setCompletedIds((completed || []).filter((c) => c.completada).map((c) => c.leccion_id))
      } catch (err) {
        console.error(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [id, user])

  async function handleEnroll() {
    if (!user) return navigate('/login')
    try {
      await enrollInCourse(user.id, id)
      setIsEnrolled(true)
      toast.success('¡Te inscribiste al curso!')
    } catch (err) {
      toast.error('No se pudo completar la inscripción')
    }
  }

  if (loading) return <Loader />
  if (!course) return <p className="text-center text-muted">Curso no encontrado.</p>

  const progreso = lessons.length ? Math.round((completedIds.length / lessons.length) * 100) : 0

  return (
    <div className="em-fade-in">
      <div className="row g-4 mb-4">
        <div className="col-lg-5">
          <img
            src={course.imagen_url || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80'}
            alt={course.titulo}
            className="img-fluid rounded-4 shadow-sm"
          />
        </div>
        <div className="col-lg-7">
          <span className="badge bg-em-yellow text-em-blue mb-2">{course.nivel}</span>
          <h2 className="fw-bold text-em-blue mb-2">{course.titulo}</h2>
          <p className="text-muted mb-3">{course.descripcion}</p>
          <div className="d-flex gap-4 text-muted small mb-4">
            <span><i className="bi bi-journal-text me-1"></i>{lessons.length} lecciones</span>
            <span><i className="bi bi-clock me-1"></i>{course.duracion}</span>
          </div>

          {isEnrolled && <ProgressBar percentage={progreso} label="Tu progreso" />}

          <div className="mt-3">
            {isEnrolled ? (
              <span className="badge bg-success px-3 py-2"><i className="bi bi-check-circle me-1"></i>Ya estás inscrito</span>
            ) : (
              <button className="btn btn-em-primary" onClick={handleEnroll}>
                Inscribirme al curso
              </button>
            )}
          </div>
        </div>
      </div>

      <h5 className="fw-bold mb-3">Contenido del curso</h5>
      <div className="list-group">
        {lessons.map((lesson, i) => {
          const done = completedIds.includes(lesson.id)
          return (
            <button
              key={lesson.id}
              className="list-group-item list-group-item-action d-flex justify-content-between align-items-center py-3"
              onClick={() => (isEnrolled ? navigate(`/leccion/${lesson.id}`) : toast.info('Inscríbete primero al curso'))}
            >
              <span>
                <i className={`bi ${done ? 'bi-check-circle-fill text-success' : 'bi-play-circle text-em-blue'} me-2`}></i>
                {i + 1}. {lesson.titulo}
              </span>
              <span className="text-muted small">{lesson.duracion || '10 min'}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
