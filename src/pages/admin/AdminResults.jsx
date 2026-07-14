import { useEffect, useState } from 'react'
import { getAllResults } from '../../services/examService'
import Loader from '../../components/Loader'

// Vista de todos los resultados de exámenes de la plataforma
export default function AdminResults() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllResults().then(setResults).catch((err) => console.error(err.message)).finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  return (
    <div className="em-fade-in">
      <h2 className="fw-bold text-em-blue mb-4">Resultados de exámenes</h2>
      <div className="em-card p-0 overflow-hidden">
        <table className="table table-hover mb-0 align-middle">
          <thead className="table-light">
            <tr><th>Usuario</th><th>Examen</th><th>Nota</th><th>Correctas</th><th>Incorrectas</th><th>Tiempo</th></tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td className="fw-semibold">{r.usuarios?.nombre}</td>
                <td>{r.examenes?.titulo}</td>
                <td><span className={`badge ${r.nota >= 60 ? 'bg-success' : 'bg-danger'}`}>{r.nota}</span></td>
                <td>{r.respuestas_correctas}</td>
                <td>{r.respuestas_incorrectas}</td>
                <td>{Math.floor(r.tiempo_segundos / 60)}m {r.tiempo_segundos % 60}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
