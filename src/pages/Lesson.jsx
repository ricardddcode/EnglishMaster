import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getLessonById, markLessonCompleted } from '../services/lessonService'
import { getExercisesByLesson } from '../services/exerciseService'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import VocabularyCard from '../components/VocabularyCard'
import ExerciseMultipleChoice from '../components/ExerciseMultipleChoice'
import ExerciseFillBlank from '../components/ExerciseFillBlank'
import ExerciseMatching from '../components/ExerciseMatching'
import ExerciseOrdering from '../components/ExerciseOrdering'
import ExerciseTranslation from '../components/ExerciseTranslation'
import Loader from '../components/Loader'

// Selecciona el componente correcto según el tipo de ejercicio guardado en Supabase
function renderExercise(exercise, onAnswer) {
  const question = exercise.preguntas?.[0]
  if (!question) return null
  switch (exercise.tipo) {
    case 'seleccion_multiple':
      return <ExerciseMultipleChoice question={question} onAnswer={onAnswer} />
    case 'completar':
      return <ExerciseFillBlank question={question} onAnswer={onAnswer} />
    case 'relacionar':
      return <ExerciseMatching question={question} onAnswer={onAnswer} />
    case 'ordenar':
      return <ExerciseOrdering question={question} onAnswer={onAnswer} />
    case 'traducir':
      return <ExerciseTranslation question={question} onAnswer={onAnswer} />
    default:
      return null
  }
}

export default function Lesson() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [lesson, setLesson] = useState(null)
  const [exercises, setExercises] = useState([])
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [loading, setLoading] = useState(true)
  const [completing, setCompleting] = useState(false)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [isBlocked, setIsBlocked] = useState(false)
  const [isCurrentAnswered, setIsCurrentAnswered] = useState(false)
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false)

  useEffect(() => {
    setCurrentIndex(0)
    setMistakes(0)
    setIsBlocked(false)
    setIsCurrentAnswered(false)
    setIsCurrentCorrect(false)
    async function loadData() {
      try {
        const [lessonData, exercisesData] = await Promise.all([
          getLessonById(id),
          getExercisesByLesson(id)
        ])
        setLesson(lessonData)
        setExercises(exercisesData || [])
      } catch (err) {
        console.error(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [id])

  function handleAnswer({ isCorrect }) {
    setScore((prev) => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }))
    setIsCurrentAnswered(true)
    setIsCurrentCorrect(isCorrect)

    if (!isCorrect) {
      const newMistakes = mistakes + 1
      setMistakes(newMistakes)
      if (newMistakes >= 2) {
        setIsBlocked(true)
      }
    } else {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1)
        setIsCurrentAnswered(false)
        setIsCurrentCorrect(false)
      }, 1200)
    }
  }

  function handleContinue() {
    setCurrentIndex((prev) => prev + 1)
    setIsCurrentAnswered(false)
    setIsCurrentCorrect(false)
  }

  async function handleComplete() {
    if (!user) return navigate('/login')
    if (isBlocked) {
      toast.error('No puedes completar la lección porque has superado el límite de errores.')
      return
    }
    setCompleting(true)
    try {
      await markLessonCompleted(user.id, id, lesson.curso_id)
      toast.success('¡Lección completada! +10 XP')
      navigate(`/cursos/${lesson.curso_id}`)
    } catch (err) {
      toast.error('No se pudo guardar tu progreso')
    } finally {
      setCompleting(false)
    }
  }

  if (loading) return <Loader />
  if (!lesson) return <p className="text-center text-muted">Lección no encontrada.</p>

  return (
    <div className="em-fade-in">
      <Link to={`/cursos/${lesson.curso_id}`} className="text-em-blue small text-decoration-none">
        <i className="bi bi-arrow-left me-1"></i>Volver al curso
      </Link>

      <h2 className="fw-bold text-em-blue mt-2 mb-4">{lesson.titulo}</h2>

      {/* Explicación */}
      <div className="em-card p-4 mb-4">
        <h5 className="fw-bold mb-3"><i className="bi bi-lightbulb text-em-yellow me-2"></i>Explicación</h5>
        <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>{lesson.explicacion}</p>
      </div>

      {/* Imagen de apoyo */}
      {lesson.imagen_url && (
        <div className="em-card p-3 mb-4 text-center">
          <img src={lesson.imagen_url} alt={lesson.titulo} className="img-fluid rounded-3" style={{ maxHeight: 320 }} />
        </div>
      )}

      {/* Ejemplos */}
      {lesson.ejemplos?.length > 0 && (
        <div className="em-card p-4 mb-4">
          <h5 className="fw-bold mb-3"><i className="bi bi-chat-quote text-em-blue me-2"></i>Ejemplos</h5>
          <ul className="mb-0">
            {lesson.ejemplos.map((ej, i) => <li key={i} className="mb-1">{ej}</li>)}
          </ul>
        </div>
      )}

      {/* Tarjetas de vocabulario */}
      {lesson.vocabulario?.length > 0 && (
        <div className="mb-4">
          <h5 className="fw-bold mb-3"><i className="bi bi-collection text-em-blue me-2"></i>Vocabulario</h5>
          <div className="row g-3">
            {lesson.vocabulario.map((card, i) => (
              <div className="col-6 col-md-4 col-lg-3" key={i}>
                <VocabularyCard card={card} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ejercicios */}
      {exercises.length > 0 && (
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0"><i className="bi bi-pencil-square text-em-blue me-2"></i>Practica lo aprendido</h5>
            <span className="badge bg-secondary">
              Ejercicio {currentIndex + 1} de {exercises.length}
            </span>
          </div>

          {!isBlocked && currentIndex < exercises.length && (
            <div>
              <div className="d-flex gap-2 mb-3">
                {exercises.map((_, idx) => (
                  <div
                    key={idx}
                    className={`flex-grow-1 rounded-pill ${idx === currentIndex ? 'bg-em-blue' : idx < currentIndex ? 'bg-success' : 'bg-light'}`}
                    style={{ height: 8 }}
                  ></div>
                ))}
              </div>

              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="fw-semibold">Vidas:</span>
                <div className="d-flex gap-1">
                  {[...Array(2)].map((_, i) => (
                    <i
                      key={i}
                      className={`bi ${i < (2 - mistakes) ? 'bi-heart-fill text-danger' : 'bi-heart text-muted'}`}
                      style={{ fontSize: '1.2rem' }}
                    ></i>
                  ))}
                </div>
              </div>

              <div key={currentIndex}>{renderExercise(exercises[currentIndex], handleAnswer)}</div>

              {isCurrentAnswered && !isCurrentCorrect && (
                <div className="mt-3">
                  <p className="text-danger small mb-2">Has cometido un error. Te quedan {2 - mistakes} vida(s).</p>
                  <button className="btn btn-outline-primary" onClick={handleContinue}>
                    Continuar
                  </button>
                </div>
              )}

              {score.total > 0 && (
                <p className="fw-semibold text-em-blue mt-3">Puntuación: {score.correct}/{score.total}</p>
              )}
            </div>
          )}

          {isBlocked && (
            <div className="em-card p-4 text-center">
              <i className="bi bi-exclamation-triangle text-warning fs-1 mb-3"></i>
              <h5 className="fw-bold">Has superado el límite de errores</h5>
              <p className="text-muted">No puedes continuar con la lección. Has cometido {mistakes} errores y el límite es 2.</p>
            </div>
          )}

          {!isBlocked && currentIndex >= exercises.length && (
            <div className="em-card p-4 text-center">
              <i className="bi bi-check-circle text-success fs-1 mb-3"></i>
              <h5 className="fw-bold">¡Ejercicios completados!</h5>
              <p className="text-muted">Has completado todos los ejercicios. Puntuación final: {score.correct}/{score.total}</p>
            </div>
          )}
        </div>
      )}

      <button
        className="btn btn-em-primary btn-lg w-100"
        onClick={handleComplete}
        disabled={completing || isBlocked || (exercises.length > 0 && currentIndex < exercises.length)}
      >
        {completing ? 'Guardando...' : <><i className="bi bi-check-circle me-2"></i>Marcar como completada</>}
      </button>
    </div>
  )
}
