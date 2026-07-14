import { useState } from 'react'

// Ejercicio de traducción de frases (español -> inglés o viceversa)
// question = { id, enunciado, respuesta_correcta, respuestas_alternativas?: string[] }
export default function ExerciseTranslation({ question, onAnswer }) {
  const [value, setValue] = useState('')
  const [answered, setAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  function normalize(str) {
    return str.trim().toLowerCase().replace(/[.,!?]/g, '')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (answered) return
    const aceptadas = [question.respuesta_correcta, ...(question.respuestas_alternativas || [])].map(normalize)
    const correct = aceptadas.includes(normalize(value))
    setIsCorrect(correct)
    setAnswered(true)
    onAnswer?.({ isCorrect: correct, respuesta: value })
  }

  return (
    <div className="em-card p-4 mb-3">
      <p className="fw-semibold mb-1">Traduce la siguiente frase:</p>
      <p className="text-em-blue fs-5 mb-3">"{question.enunciado}"</p>
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <input
          type="text"
          className={`form-control ${answered ? (isCorrect ? 'is-valid' : 'is-invalid') : ''}`}
          placeholder="Tu traducción..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={answered}
        />
        <button type="submit" className="btn btn-em-primary" disabled={answered || !value}>
          Verificar
        </button>
      </form>
      {answered && !isCorrect && (
        <p className="text-danger small mt-2 mb-0">
          Respuesta esperada: <strong>{question.respuesta_correcta}</strong>
        </p>
      )}
    </div>
  )
}
