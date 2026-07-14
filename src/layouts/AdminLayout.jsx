import { NavLink, Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const menu = [
  { to: '/admin', label: 'Resumen', icon: 'bi-speedometer2', end: true },
  { to: '/admin/cursos', label: 'Cursos', icon: 'bi-journal-bookmark' },
  { to: '/admin/lecciones', label: 'Lecciones', icon: 'bi-book' },
  { to: '/admin/preguntas', label: 'Preguntas', icon: 'bi-patch-question' },
  { to: '/admin/clases', label: 'Clases', icon: 'bi-diagram-3' },
  { to: '/admin/usuarios', label: 'Usuarios', icon: 'bi-people' },
  { to: '/admin/resultados', label: 'Resultados', icon: 'bi-bar-chart' }
]

// Layout del panel administrador con menú lateral
export default function AdminLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1 d-flex" style={{ paddingTop: 76 }}>
        <aside className="bg-white border-end p-3" style={{ width: 240, minHeight: 'calc(100vh - 76px)' }}>
          <p className="text-uppercase text-muted small fw-bold px-2 mb-3">Panel administrador</p>
          <nav className="nav flex-column gap-1">
            {menu.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-link rounded-3 px-3 py-2 ${isActive ? 'bg-em-blue text-white' : 'text-dark'}`
                }
              >
                <i className={`bi ${item.icon} me-2`}></i>{item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
