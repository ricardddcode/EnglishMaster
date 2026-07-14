import { useState } from 'react'

export default function GrammarThemeAccordion({ title, level, explanation, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="em-card p-4 mb-3">
      <button
        className="btn btn-link text-decoration-none p-0 w-100 d-flex justify-content-between align-items-center"
        onClick={() => setOpen((v) => !v)}
        style={{ textAlign: 'left' }}
      >
        <div>
          <h3 className="fw-bold text-em-blue mb-1">{title}</h3>
          <div className="text-muted small">{level}</div>
        </div>
        <i className={`bi ${open ? 'bi-chevron-up' : 'bi-chevron-down'} text-em-blue`} />
      </button>

      {open && (
        <div className="mt-3">
          {explanation && <p className="text-muted mb-3">{explanation}</p>}
          {children}
        </div>
      )}
    </div>
  )
}

