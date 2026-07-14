import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Loader from './Loader'

// Bloquea el acceso al panel administrador a usuarios sin rol "admin"
export default function AdminRoute() {
  const { user, isAdmin, loading } = useAuth()

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />

  return <Outlet />
}
