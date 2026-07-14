import { useEffect, useState } from 'react'
import { getRanking } from '../services/profileService'
import { useAuth } from '../hooks/useAuth'
import Loader from '../components/Loader'

export default function Ranking() {
  const { user } = useAuth()
  const [ranking, setRanking] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRanking(20)
      .then(setRanking)
      .catch((err) => console.error(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  const medalColors = ['text-em-yellow', 'text-secondary', 'text-warning']

  return (
    <div className="em-fade-in">
      <h2 className="fw-bold text-em-blue mb-1">Ranking de estudiantes</h2>
      <p className="text-muted mb-4">Los estudiantes con más XP acumulado en English Master.</p>

      <div className="em-card p-3">
        <ul className="list-group list-group-flush">
          {ranking.map((r, i) => (
            <li
              key={r.id}
              className={`list-group-item d-flex align-items-center justify-content-between py-3 ${
                r.id === user?.id ? 'bg-light' : ''
              }`}
            >
              <div className="d-flex align-items-center gap-3">
                <span className={`fw-bold fs-5 ${medalColors[i] || 'text-muted'}`} style={{ width: 28 }}>
                  {i < 3 ? <i className="bi bi-trophy-fill"></i> : i + 1}
                </span>
                <img
                  src={r.foto_url || `https://api.dicebear.com/7.x/initials/svg?seed=${r.nombre}`}
                  alt={r.nombre}
                  className="rounded-circle"
                  width="40"
                  height="40"
                />
                <div>
                  <p className="fw-semibold mb-0">{r.nombre}</p>
                  <p className="text-muted small mb-0">{r.nivel}</p>
                </div>
              </div>
              <span className="badge bg-em-blue px-3 py-2">{r.xp} XP</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
