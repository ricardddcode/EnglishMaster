import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { updateProfile, uploadAvatar, getUserBadges } from '../services/profileService'
import { getResultsByUser } from '../services/examService'
import { useToast } from '../hooks/useToast'
import BadgeItem from '../components/BadgeItem'
import Loader from '../components/Loader'

export default function Profile() {
  const { user, profile, refreshProfile } = useAuth()
  const toast = useToast()

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ nombre: profile?.nombre || '' })
  const [badges, setBadges] = useState([])
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user) return
    Promise.all([getUserBadges(user.id), getResultsByUser(user.id)])
      .then(([b, r]) => {
        setBadges(b || [])
        setResults(r || [])
      })
      .catch((err) => console.error(err.message))
      .finally(() => setLoading(false))
  }, [user])

  useEffect(() => {
    setForm({ nombre: profile?.nombre || '' })
  }, [profile])

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0]
    if (!file || !user) return
    try {
      await uploadAvatar(user.id, file)
      await refreshProfile()
      toast.success('Foto de perfil actualizada')
    } catch (err) {
      toast.error('No se pudo subir la imagen')
    }
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile(user.id, { nombre: form.nombre })
      await refreshProfile()
      setEditing(false)
      toast.success('Perfil actualizado')
    } catch (err) {
      toast.error('No se pudo actualizar el perfil')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader />

  const cursosCompletados = results.filter((r) => r.nota >= 60).length
  const promedioNotas = results.length
    ? Math.round(results.reduce((acc, r) => acc + r.nota, 0) / results.length)
    : 0

  return (
    <div className="em-fade-in">
      <div className="row g-4">
        {/* Datos del perfil */}
        <div className="col-lg-4">
          <div className="em-card p-4 text-center">
            <div className="position-relative d-inline-block mb-3">
              <img
                src={profile?.foto_url || `https://api.dicebear.com/7.x/initials/svg?seed=${profile?.nombre || 'U'}`}
                alt="Foto de perfil"
                className="rounded-circle"
                width="110"
                height="110"
                style={{ objectFit: 'cover' }}
              />
              <label className="btn btn-sm btn-em-primary rounded-circle position-absolute bottom-0 end-0" style={{ width: 36, height: 36, padding: 0 }}>
                <i className="bi bi-camera"></i>
                <input type="file" accept="image/*" hidden onChange={handleAvatarChange} />
              </label>
            </div>

            {editing ? (
              <form onSubmit={handleSave} className="mt-2">
                <input
                  className="form-control text-center mb-2"
                  value={form.nombre}
                  onChange={(e) => setForm({ nombre: e.target.value })}
                />
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-em-primary btn-sm w-100" disabled={saving}>
                    {saving ? 'Guardando...' : 'Guardar'}
                  </button>
                  <button type="button" className="btn btn-outline-secondary btn-sm w-100" onClick={() => setEditing(false)}>
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h4 className="fw-bold mb-0">{profile?.nombre}</h4>
                <p className="text-muted small mb-2">{profile?.correo}</p>
                <button className="btn btn-em-outline btn-sm" onClick={() => setEditing(true)}>
                  <i className="bi bi-pencil me-1"></i>Editar perfil
                </button>
              </>
            )}

            <hr />
            <div className="row text-center">
              <div className="col-6">
                <p className="text-muted small mb-0">Nivel</p>
                <p className="fw-bold text-em-blue">{profile?.nivel}</p>
              </div>
              <div className="col-6">
                <p className="text-muted small mb-0">XP</p>
                <p className="fw-bold text-em-blue">{profile?.xp || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas e insignias */}
        <div className="col-lg-8">
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="em-card p-4 text-center">
                <i className="bi bi-check2-circle text-em-blue fs-3"></i>
                <p className="fw-bold fs-4 mb-0">{cursosCompletados}</p>
                <p className="text-muted small mb-0">Cursos completados</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="em-card p-4 text-center">
                <i className="bi bi-clipboard-data text-em-blue fs-3"></i>
                <p className="fw-bold fs-4 mb-0">{results.length}</p>
                <p className="text-muted small mb-0">Exámenes presentados</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="em-card p-4 text-center">
                <i className="bi bi-graph-up text-em-blue fs-3"></i>
                <p className="fw-bold fs-4 mb-0">{promedioNotas}</p>
                <p className="text-muted small mb-0">Promedio de notas</p>
              </div>
            </div>
          </div>

          <div className="em-card p-4">
            <h5 className="fw-bold mb-3">Mis insignias</h5>
            {badges.length === 0 ? (
              <p className="text-muted small mb-0">Aún no has ganado insignias. ¡Sigue aprendiendo!</p>
            ) : (
              <div className="row g-3">
                {badges.map((b) => (
                  <div className="col-4 col-md-3" key={b.id}>
                    <BadgeItem badge={b} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
