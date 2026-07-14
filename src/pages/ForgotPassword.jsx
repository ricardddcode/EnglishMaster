import { useState } from 'react'
import { Link } from 'react-router-dom'
import { resetPassword } from '../services/authService'
import { useToast } from '../hooks/useToast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Ingresa un correo válido')
      return
    }
    setLoading(true)
    try {
      await resetPassword(email)
      setSent(true)
      toast.success('Te enviamos un enlace para restablecer tu contraseña')
    } catch (err) {
      toast.error(err.message || 'No se pudo enviar el correo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section-py" style={{ maxWidth: 460 }}>
      <div className="em-card p-4 p-md-5 em-fade-in">
        <h2 className="fw-bold text-em-blue mb-1">Recuperar contraseña</h2>
        <p className="text-muted mb-4">
          Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña.
        </p>

        {sent ? (
          <div className="alert alert-success">
            <i className="bi bi-envelope-check me-2"></i>
            Revisa tu bandeja de entrada para continuar.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label fw-semibold">Correo electrónico</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
              />
            </div>
            <button type="submit" className="btn btn-em-primary w-100" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar enlace'}
            </button>
          </form>
        )}

        <p className="text-center small text-muted mt-4 mb-0">
          <Link to="/login" className="text-em-blue fw-semibold text-decoration-none">
            <i className="bi bi-arrow-left me-1"></i>Volver a iniciar sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
