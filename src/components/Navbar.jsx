import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'
import { signOut } from '../services/authService'
import { useToast } from '../hooks/useToast'

// Navbar fija usada en toda la aplicación (landing y páginas internas)
export default function Navbar() {
  const { user, profile, isAdmin } = useAuth()
  const { darkMode, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const toast = useToast()

  async function handleLogout() {
    try {
      await signOut()
      toast.success('Sesión cerrada correctamente')
      navigate('/')
    } catch (err) {
      toast.error('No se pudo cerrar sesión')
    }
  }

  return (
    <nav className="navbar navbar-expand-lg em-navbar fixed-top py-3">
      <div className="container">
        <Link className="navbar-brand em-logo" to="/">
          English<span>Master</span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#emNavbarContent"
        >
          <i className="bi bi-list fs-2 text-em-blue"></i>
        </button>

        <div className="collapse navbar-collapse" id="emNavbarContent">
          {!user ? (
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#beneficios">Beneficios</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#opiniones">Opiniones</a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-semibold" href="#faq">Preguntas</a>
              </li>
              <li className="nav-item">
                <button className="btn btn-em-outline btn-sm ms-lg-2" onClick={() => navigate('/login')}>
                  Iniciar sesión
                </button>
              </li>
              <li className="nav-item">
                <button className="btn btn-em-primary btn-sm ms-lg-2" onClick={() => navigate('/register')}>
                  Comenzar ahora
                </button>
              </li>
            </ul>
          ) : (
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/dashboard">Dashboard</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/cursos">Cursos</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/clases">Mis clases</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/ranking">Ranking</NavLink>
              </li>
              {isAdmin && (
                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/admin">Admin</NavLink>
                </li>
              )}
              <li className="nav-item">
                <button className="btn btn-sm btn-light rounded-circle me-1" onClick={toggleTheme} title="Cambiar tema">
                  <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon-stars'} text-em-blue`}></i>
                </button>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  <img
                    src={profile?.foto_url || 'https://api.dicebear.com/7.x/initials/svg?seed=' + (profile?.nombre || 'U')}
                    alt="avatar"
                    width="32"
                    height="32"
                    className="rounded-circle"
                  />
                  <span className="fw-semibold">{profile?.nombre?.split(' ')[0] || 'Usuario'}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  <li>
                    <Link className="dropdown-item" to="/perfil"><i className="bi bi-person me-2"></i>Mi perfil</Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}
