import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { updatePassword } from '../services/authService'
import { useToast } from '../hooks/useToast'

// Página a la que llega el usuario desde el enlace de correo de recuperación
export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  async function handleSubmit(e) {
    e.preventDefault()
    if (password.length < 6) return toast.error('Mínimo 6 caracteres')
    if (password !== confirm) return toast.error('Las contraseñas no coinciden')
    setLoading(true)
    try {
      await updatePassword(password)
      toast.success('Contraseña actualizada correctamente')
      navigate('/login')
    } catch (err) {
      toast.error(err.message || 'No se pudo actualizar la contraseña')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section-py" style={{ maxWidth: 460 }}>
      <div className="em-card p-4 p-md-5 em-fade-in">
        <h2 className="fw-bold text-em-blue mb-1">Nueva contraseña</h2>
        <p className="text-muted mb-4">Escribe tu nueva contraseña para continuar.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nueva contraseña</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirmar contraseña</label>
            <input type="password" className="form-control" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-em-primary w-100" disabled={loading}>
            {loading ? 'Actualizando...' : 'Actualizar contraseña'}
          </button>
        </form>
      </div>
    </div>
  )
}
