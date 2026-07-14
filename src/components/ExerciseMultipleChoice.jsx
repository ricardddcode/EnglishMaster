import { useState } from 'react'

// Ejercicio de selección múltiple
// question = { id, enunciado, opciones: string[], respuesta_correcta: string }
export default function ExerciseMultipleChoice({ question, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)

  function handleSelect(option) {
    if (answered) return
    setSelected(option)
    setAnswered(true)
    const isCorrect = option === question.respuesta_correcta
    onAnswer?.({ isCorrect, respuesta: option })
  }

  return (
    <div className="em-card p-4 mb-3">
      <p className="fw-semibold mb-3">{question.enunciado}</p>
      <div className="d-grid gap-2">
        {question.opciones.map((opt, i) => {
          let btnClass = 'btn-outline-secondary'
          if (answered && opt === question.respuesta_correcta) btnClass = 'btn-success'
          else if (answered && opt === selected) btnClass = 'btn-danger'
          return (
            <button
              key={i}
              className={`btn ${btnClass} text-start`}
              onClick={() => handleSelect(opt)}
              disabled={answered}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}
