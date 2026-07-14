import { useEffect, useState } from 'react'
import { getCourses, createCourse, updateCourse, deleteCourse } from '../../services/courseService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

const emptyForm = { titulo: '', descripcion: '', nivel: 'A1', cantidad_lecciones: 0, duracion: '', imagen_url: '' }

// CRUD completo de cursos para el panel administrador
export default function AdminCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const toast = useToast()

  function loadCourses() {
    setLoading(true)
    getCourses().then(setCourses).catch((err) => toast.error(err.message)).finally(() => setLoading(false))
  }

  useEffect(loadCourses, [])

  function openCreate() {
    setForm(emptyForm)
    setEditingId(null)
    setShowModal(true)
  }

  function openEdit(course) {
    setForm(course)
    setEditingId(course.id)
    setShowModal(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editingId) {
        await updateCourse(editingId, form)
        toast.success('Curso actualizado')
      } else {
        await createCourse(form)
        toast.success('Curso creado')
      }
      setShowModal(false)
      loadCourses()
    } catch (err) {
      toast.error(err.message || 'Error guardando el curso')
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este curso? Esta acción no se puede deshacer.')) return
    try {
      await deleteCourse(id)
      toast.success('Curso eliminado')
      loadCourses()
    } catch (err) {
      toast.error('No se pudo eliminar el curso')
    }
  }

  return (
    <div className="em-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-em-blue mb-0">Gestión de cursos</h2>
        <button className="btn btn-em-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1"></i>Nuevo curso
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="em-card p-0 overflow-hidden">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Título</th>
                <th>Nivel</th>
                <th>Lecciones</th>
                <th>Duración</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td className="fw-semibold">{c.titulo}</td>
                  <td><span className="badge bg-em-yellow text-em-blue">{c.nivel}</span></td>
                  <td>{c.cantidad_lecciones}</td>
                  <td>{c.duracion}</td>
                  <td className="text-end">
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
                <h5 className="modal-title fw-bold">{editingId ? 'Editar curso' : 'Nuevo curso'}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Título</label>
                    <input className="form-control" required value={form.titulo}
                      onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Descripción</label>
                    <textarea className="form-control" rows="3" required value={form.descripcion}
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
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Cantidad de lecciones</label>
                    <input type="number" className="form-control" value={form.cantidad_lecciones}
                      onChange={(e) => setForm({ ...form, cantidad_lecciones: Number(e.target.value) })} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Duración</label>
                    <input className="form-control" placeholder="Ej. 4 horas" value={form.duracion}
                      onChange={(e) => setForm({ ...form, duracion: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">URL de imagen</label>
                    <input className="form-control" value={form.imagen_url}
                      onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />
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
