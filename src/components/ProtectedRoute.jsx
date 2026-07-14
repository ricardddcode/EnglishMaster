import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Loader from './Loader'

// Bloquea el acceso a rutas privadas si no hay sesión iniciada
export default function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace />

  return <Outlet />
}
