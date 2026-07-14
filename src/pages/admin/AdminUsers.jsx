import { useEffect, useState } from 'react'
import { getAllUsers, updateUserRole, deleteUser } from '../../services/profileService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

// Administración de usuarios: cambiar rol o eliminar
export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  function loadUsers() {
    setLoading(true)
    getAllUsers().then(setUsers).catch((err) => toast.error(err.message)).finally(() => setLoading(false))
  }

  useEffect(loadUsers, [])

  async function handleRoleChange(id, rol) {
    try {
      await updateUserRole(id, rol)
      toast.success('Rol actualizado')
      loadUsers()
    } catch (err) {
      toast.error('No se pudo actualizar el rol')
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este usuario del sistema?')) return
    try {
      await deleteUser(id)
      toast.success('Usuario eliminado')
      loadUsers()
    } catch (err) {
      toast.error('No se pudo eliminar el usuario')
    }
  }

  if (loading) return <Loader />

  return (
    <div className="em-fade-in">
      <h2 className="fw-bold text-em-blue mb-4">Gestión de usuarios</h2>
      <div className="em-card p-0 overflow-hidden">
        <table className="table table-hover mb-0 align-middle">
          <thead className="table-light">
            <tr><th>Nombre</th><th>Correo</th><th>Nivel</th><th>XP</th><th>Rol</th><th className="text-end">Acciones</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="fw-semibold">{u.nombre}</td>
                <td>{u.correo}</td>
                <td>{u.nivel}</td>
                <td>{u.xp}</td>
                <td>
                  <select className="form-select form-select-sm" value={u.rol || 'estudiante'}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}>
                    <option value="estudiante">Estudiante</option>
                    <option value="admin">Administrador</option>
                  </select>
                </td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
