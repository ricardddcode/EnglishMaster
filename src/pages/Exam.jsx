import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getExamById, saveExamResult } from '../services/examService'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import ExerciseMultipleChoice from '../components/ExerciseMultipleChoice'
import ProgressBar from '../components/ProgressBar'
import Loader from '../components/Loader'

export default function Exam() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [exam, setExam] = useState(null)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])
  const [startTime] = useState(Date.now())
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getExamById(id)
      .then(setExam)
      .catch((err) => console.error(err.message))
      .finally(() => setLoading(false))
  }, [id])

  function handleAnswer({ isCorrect, respuesta }) {
    const newAnswers = [...answers, { isCorrect, respuesta }]
    setAnswers(newAnswers)

    if (current + 1 < exam.preguntas.length) {
      setTimeout(() => setCurrent(current + 1), 600)
    } else {
      setTimeout(() => finishExam(newAnswers), 600)
    }
  }

  async function finishExam(finalAnswers) {
    setSubmitting(true)
    const correctas = finalAnswers.filter((a) => a.isCorrect).length
    const incorrectas = finalAnswers.length - correctas
    const nota = Math.round((correctas / finalAnswers.length) * 100)
    const tiempoSegundos = Math.round((Date.now() - startTime) / 1000)

    try {
      if (user) {
        await saveExamResult({
          usuarioId: user.id,
          examenId: id,
          nota,
          correctas,
          incorrectas,
          tiempoSegundos
        })
      }
      navigate(`/examen/${id}/resultados`, {
        state: { nota, correctas, incorrectas, tiempoSegundos, total: finalAnswers.length }
      })
    } catch (err) {
      toast.error('No se pudo guardar tu resultado')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || submitting) return <Loader />
  if (!exam) return <p className="text-center text-muted">Examen no encontrado.</p>

  const question = exam.preguntas[current]
  const progreso = Math.round((current / exam.preguntas.length) * 100)

  return (
    <div className="em-fade-in" style={{ maxWidth: 640 }}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h4 className="fw-bold text-em-blue mb-0">{exam.titulo}</h4>
        <span className="badge bg-em-yellow text-em-blue">{current + 1}/{exam.preguntas.length}</span>
      </div>
      <ProgressBar percentage={progreso} />
      <div className="mt-4">
        <ExerciseMultipleChoice question={question} onAnswer={handleAnswer} />
      </div>
    </div>
  )
}
