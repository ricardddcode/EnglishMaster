import { useEffect, useState } from 'react'

// Ejercicio de ordenar palabras para formar una oración
// question = { id, palabras: string[] (desordenadas), respuesta_correcta: string }
export default function ExerciseOrdering({ question, onAnswer }) {
  const [available, setAvailable] = useState([])
  const [chosen, setChosen] = useState([])
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  useEffect(() => {
    setAvailable([...question.palabras].sort(() => Math.random() - 0.5))
    setChosen([])
    setChecked(false)
  }, [question])

  function addWord(word, idx) {
    setChosen([...chosen, word])
    setAvailable(available.filter((_, i) => i !== idx))
  }

  function removeWord(word, idx) {
    setAvailable([...available, word])
    setChosen(chosen.filter((_, i) => i !== idx))
  }

  function checkAnswer() {
    const built = chosen.join(' ')
    const correct = built.trim().toLowerCase() === question.respuesta_correcta.trim().toLowerCase()
    setIsCorrect(correct)
    setChecked(true)
    onAnswer?.({ isCorrect: correct, respuesta: built })
  }

  return (
    <div className="em-card p-4 mb-3">
      <p className="fw-semibold mb-3">Ordena las palabras para formar la oración correcta</p>

      <div className="border rounded-3 p-3 mb-3 d-flex flex-wrap gap-2" style={{ minHeight: 60 }}>
        {chosen.map((w, i) => (
          <button key={i} className="btn btn-em-primary btn-sm" onClick={() => removeWord(w, i)} disabled={checked}>
            {w}
          </button>
        ))}
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {available.map((w, i) => (
          <button key={i} className="btn btn-outline-secondary btn-sm" onClick={() => addWord(w, i)} disabled={checked}>
            {w}
          </button>
        ))}
      </div>

      <button className="btn btn-em-accent" onClick={checkAnswer} disabled={checked || available.length > 0}>
        Verificar oración
      </button>

      {checked && (
        <p className={`mt-3 mb-0 fw-semibold ${isCorrect ? 'text-success' : 'text-danger'}`}>
          {isCorrect ? '¡Correcto!' : `Respuesta correcta: ${question.respuesta_correcta}`}
        </p>
      )}
    </div>
  )
}
