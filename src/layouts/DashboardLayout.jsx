import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

// Layout privado: dashboard, cursos, lecciones, exámenes, perfil, ranking
export default function DashboardLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1 bg-body" style={{ paddingTop: 90 }}>
        <div className="container section-py">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
