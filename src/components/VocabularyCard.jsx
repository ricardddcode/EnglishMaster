import { useState } from 'react'

// Tarjeta de vocabulario (flip card) con audio de pronunciación
// card = { palabra, traduccion, imagen_url, audio_url }
export default function VocabularyCard({ card }) {
  const [flipped, setFlipped] = useState(false)

  function playAudio(e) {
    e.stopPropagation()
    if (card.audio_url) {
      new Audio(card.audio_url).play().catch(() => {})
    } else if ('speechSynthesis' in window) {
      // Fallback: sintetiza la pronunciación en inglés si no hay audio_url
      const utterance = new SpeechSynthesisUtterance(card.palabra)
      utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className={`em-flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
      <div className="em-flashcard-inner">
        <div className="em-flashcard-face em-flashcard-front">
          {card.imagen_url && (
            <img src={card.imagen_url} alt={card.palabra} style={{ width: 48, height: 48, objectFit: 'cover' }} className="rounded-circle mb-2" />
          )}
          <h5 className="fw-bold mb-1">{card.palabra}</h5>
          <button className="btn btn-sm btn-light rounded-circle mt-1" onClick={playAudio} title="Escuchar pronunciación">
            <i className="bi bi-volume-up text-em-blue"></i>
          </button>
        </div>
        <div className="em-flashcard-face em-flashcard-back">
          <h5 className="fw-bold mb-0">{card.traduccion}</h5>
        </div>
      </div>
    </div>
  )
}
