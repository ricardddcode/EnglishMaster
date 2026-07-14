import { useState } from 'react'

// Ejercicio de relacionar palabras (inglés <-> español)
// question = { id, pares: [{ izquierda, derecha }] }
export default function ExerciseMatching({ question, onAnswer }) {
  const [selectedLeft, setSelectedLeft] = useState(null)
  const [matched, setMatched] = useState({}) // { izquierda: derecha }
  const [wrongPair, setWrongPair] = useState(null)
  const [verified, setVerified] = useState(false)

  const rightOptions = question.pares.map((p) => p.derecha)
  const allMatched = Object.keys(matched).length === question.pares.length

  function handleLeftClick(izq) {
    if (matched[izq] || verified) return
    setSelectedLeft(izq)
  }

  function handleRightClick(der) {
    if (!selectedLeft || verified) return
    const correctPair = question.pares.find((p) => p.izquierda === selectedLeft)
    if (correctPair.derecha === der) {
      const newMatched = { ...matched, [selectedLeft]: der }
      setMatched(newMatched)
      setSelectedLeft(null)
      if (Object.keys(newMatched).length === question.pares.length) {
        setVerified(true)
        onAnswer?.({ isCorrect: true, respuesta: newMatched })
      }
    } else {
      setWrongPair(der)
      setTimeout(() => setWrongPair(null), 500)
    }
  }

  function handleVerify() {
    if (verified) return
    setVerified(true)
    onAnswer?.({ isCorrect: false, respuesta: matched })
  }

  return (
    <div className="em-card p-4 mb-3">
      <p className="fw-semibold mb-3">Relaciona cada palabra con su traducción</p>
      <div className="row g-2">
        <div className="col-6">
          {question.pares.map((p) => (
            <button
              key={p.izquierda}
              className={`btn w-100 mb-2 ${
                matched[p.izquierda] ? 'btn-success' : selectedLeft === p.izquierda ? 'btn-em-primary' : 'btn-outline-secondary'
              }`}
              onClick={() => handleLeftClick(p.izquierda)}
              disabled={!!matched[p.izquierda] || verified}
            >
              {p.izquierda}
            </button>
          ))}
        </div>
        <div className="col-6">
          {rightOptions.map((der) => {
            const isUsed = Object.values(matched).includes(der)
            return (
              <button
                key={der}
                className={`btn w-100 mb-2 ${
                  isUsed ? 'btn-success' : wrongPair === der ? 'btn-danger' : 'btn-outline-secondary'
                }`}
                onClick={() => handleRightClick(der)}
                disabled={isUsed || verified}
              >
                {der}
              </button>
            )
          })}
        </div>
      </div>

      {!allMatched && !verified && (
        <button className="btn btn-em-accent mt-3" onClick={handleVerify}>
          Verificar respuestas
        </button>
      )}

      {allMatched && <p className="text-success fw-semibold mt-2 mb-0">¡Excelente, todo emparejado correctamente!</p>}
    </div>
  )
}
