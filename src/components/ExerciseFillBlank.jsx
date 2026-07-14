import { useState } from 'react'

// Ejercicio de completar espacios en blanco
// question = { id, enunciado (usa "___" para el espacio), respuesta_correcta }
export default function ExerciseFillBlank({ question, onAnswer }) {
  const [value, setValue] = useState('')
  const [answered, setAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (answered) return
    const correct = value.trim().toLowerCase() === question.respuesta_correcta.trim().toLowerCase()
    setIsCorrect(correct)
    setAnswered(true)
    onAnswer?.({ isCorrect: correct, respuesta: value })
  }

  return (
    <div className="em-card p-4 mb-3">
      <p className="fw-semibold mb-3">{question.enunciado}</p>
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <input
          type="text"
          className={`form-control ${answered ? (isCorrect ? 'is-valid' : 'is-invalid') : ''}`}
          placeholder="Escribe tu respuesta..."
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
          Respuesta correcta: <strong>{question.respuesta_correcta}</strong>
        </p>
      )}
    </div>
  )
}
