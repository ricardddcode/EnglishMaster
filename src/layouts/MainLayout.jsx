import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

// Layout público: landing, login, registro, recuperación de contraseña
export default function MainLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1" style={{ paddingTop: 76 }}>
        <Outlet />
      </main>
    </div>
  )
}


