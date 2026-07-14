import { useEffect, useState } from 'react'
import { getCourses } from '../../services/courseService'
import { getAllUsers } from '../../services/profileService'
import { getAllResults } from '../../services/examService'
import Loader from '../../components/Loader'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ cursos: 0, usuarios: 0, resultados: 0, promedio: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getCourses(), getAllUsers(), getAllResults()])
      .then(([cursos, usuarios, resultados]) => {
        const promedio = resultados.length
          ? Math.round(resultados.reduce((acc, r) => acc + r.nota, 0) / resultados.length)
          : 0
        setStats({ cursos: cursos.length, usuarios: usuarios.length, resultados: resultados.length, promedio })
      })
      .catch((err) => console.error(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  const cards = [
    { label: 'Cursos activos', value: stats.cursos, icon: 'bi-journal-bookmark' },
    { label: 'Usuarios registrados', value: stats.usuarios, icon: 'bi-people' },
    { label: 'Exámenes presentados', value: stats.resultados, icon: 'bi-clipboard-data' },
    { label: 'Promedio de notas', value: stats.promedio, icon: 'bi-graph-up' }
  ]

  return (
    <div className="em-fade-in">
      <h2 className="fw-bold text-em-blue mb-4">Resumen general</h2>
      <div className="row g-4">
        {cards.map((c) => (
          <div className="col-md-6 col-lg-3" key={c.label}>
            <div className="em-card p-4 text-center">
              <i className={`bi ${c.icon} text-em-blue fs-2`}></i>
              <p className="fw-bold fs-3 mb-0 mt-2">{c.value}</p>
              <p className="text-muted small mb-0">{c.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
