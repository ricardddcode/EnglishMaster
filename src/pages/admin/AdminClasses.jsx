import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getClasses, createClass, updateClass, deleteClass } from '../../services/classService'
import { getAllUsers } from '../../services/profileService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

const emptyForm = { nombre: '', descripcion: '', nivel: 'A1', profesor_id: '', activa: true }

// CRUD de clases para el panel administrador. Desde aquí se crean los
// grupos/salones a los que luego se les asignan cursos y estudiantes
// (ver AdminClassDetail para la matrícula y asignación de contenido).
export default function AdminClasses() {
  const [classes, setClasses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const toast = useToast()

  function loadClasses() {
    setLoading(true)
    getClasses().then(setClasses).catch((err) => toast.error(err.message)).finally(() => setLoading(false))
  }

  useEffect(() => {
    loadClasses()
    getAllUsers().then(setTeachers).catch(() => {})
  }, [])

  function openCreate() {
    setForm(emptyForm)
    setEditingId(null)
    setShowModal(true)
  }

  function openEdit(clase) {
    setForm({
      nombre: clase.nombre,
      descripcion: clase.descripcion || '',
      nivel: clase.nivel,
      profesor_id: clase.profesor_id || '',
      activa: clase.activa
    })
    setEditingId(clase.id)
    setShowModal(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const payload = { ...form, profesor_id: form.profesor_id || null }
      if (editingId) {
        await updateClass(editingId, payload)
        toast.success('Clase actualizada')
      } else {
        await createClass(payload)
        toast.success('Clase creada')
      }
      setShowModal(false)
      loadClasses()
    } catch (err) {
      toast.error(err.message || 'Error guardando la clase')
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar esta clase? Se eliminarán también sus matrículas y asignaciones de cursos.')) return
    try {
      await deleteClass(id)
      toast.success('Clase eliminada')
      loadClasses()
    } catch (err) {
      toast.error('No se pudo eliminar la clase')
    }
  }

  return (
    <div className="em-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-em-blue mb-1">Gestión de clases</h2>
          <p className="text-muted mb-0">Crea grupos de estudiantes y asígnales cursos del catálogo.</p>
        </div>
        <button className="btn btn-em-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1"></i>Nueva clase
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : classes.length === 0 ? (
        <div className="em-card text-center py-5">
          <i className="bi bi-people fs-1 text-em-blue"></i>
          <p className="text-muted mt-3 mb-0">Aún no has creado ninguna clase.</p>
        </div>
      ) : (
        <div className="em-card p-0 overflow-hidden">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Nombre</th>
                <th>Nivel</th>
                <th>Profesor</th>
                <th>Código</th>
                <th>Estado</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.id}>
                  <td className="fw-semibold">{c.nombre}</td>
                  <td><span className="badge bg-em-yellow text-em-blue">{c.nivel}</span></td>
                  <td>{c.profesor?.nombre || <span className="text-muted">Sin asignar</span>}</td>
                  <td><code>{c.codigo_acceso}</code></td>
                  <td>
                    {c.activa
                      ? <span className="badge bg-success-subtle text-success">Activa</span>
                      : <span className="badge bg-secondary-subtle text-secondary">Inactiva</span>}
                  </td>
                  <td className="text-end">
                    <Link className="btn btn-sm btn-em-primary me-2" to={`/admin/clases/${c.id}`}>
                      <i className="bi bi-diagram-3 me-1"></i>Asignar
                    </Link>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openEdit(c)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 rounded-4">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{editingId ? 'Editar clase' : 'Nueva clase'}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Nombre de la clase</label>
                    <input className="form-control" required placeholder="Ej. Grupo A1 - Lunes y Miércoles"
                      value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Descripción</label>
                    <textarea className="form-control" rows="2" value={form.descripcion}
                      onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Nivel</label>
                    <select className="form-select" value={form.nivel}
                      onChange={(e) => setForm({ ...form, nivel: e.target.value })}>
                      <option value="A1">A1 - Beginner</option>
                      <option value="A2">A2 - Elementary</option>
                      <option value="B1">B1 - Intermediate</option>
                      <option value="B2">B2 - Upper Intermediate</option>
                      <option value="C1">C1 - Advanced</option>
                      <option value="C2">C2 - Proficiency</option>
                    </select>
                  </div>
                  <div className="col-md-5">
                    <label className="form-label fw-semibold">Profesor</label>
                    <select className="form-select" value={form.profesor_id}
                      onChange={(e) => setForm({ ...form, profesor_id: e.target.value })}>
                      <option value="">Sin asignar</option>
                      {teachers.map((t) => (
                        <option key={t.id} value={t.id}>{t.nombre} ({t.correo})</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-3 d-flex align-items-end">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="activaSwitch" checked={form.activa}
                        onChange={(e) => setForm({ ...form, activa: e.target.checked })} />
                      <label className="form-check-label fw-semibold" htmlFor="activaSwitch">Activa</label>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-em-primary">Guardar</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
