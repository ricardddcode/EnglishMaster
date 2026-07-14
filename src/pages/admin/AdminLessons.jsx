import { useEffect, useState } from 'react'
import { getCourses } from '../../services/courseService'
import { getLessonsByCourse, createLesson, updateLesson, deleteLesson } from '../../services/lessonService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

const emptyForm = { titulo: '', explicacion: '', duracion: '', orden: 1, curso_id: '' }

// CRUD de lecciones, filtrado por curso seleccionado
export default function AdminLessons() {
  const [courses, setCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState('')
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const toast = useToast()

  useEffect(() => {
    getCourses().then((data) => {
      setCourses(data)
      if (data.length) setSelectedCourse(data[0].id)
    }).catch((err) => toast.error(err.message))
  }, [])

  useEffect(() => {
    if (!selectedCourse) return
    setLoading(true)
    getLessonsByCourse(selectedCourse).then(setLessons).catch((err) => toast.error(err.message)).finally(() => setLoading(false))
  }, [selectedCourse])

  function openCreate() {
    setForm({ ...emptyForm, curso_id: selectedCourse, orden: lessons.length + 1 })
    setEditingId(null)
    setShowModal(true)
  }

  function openEdit(lesson) {
    setForm(lesson)
    setEditingId(lesson.id)
    setShowModal(true)
  }

  async function refreshLessons() {
    const data = await getLessonsByCourse(selectedCourse)
    setLessons(data)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editingId) {
        await updateLesson(editingId, form)
        toast.success('Lección actualizada')
      } else {
        await createLesson(form)
        toast.success('Lección creada')
      }
      setShowModal(false)
      refreshLessons()
    } catch (err) {
      toast.error(err.message || 'Error guardando la lección')
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar esta lección?')) return
    try {
      await deleteLesson(id)
      toast.success('Lección eliminada')
      refreshLessons()
    } catch (err) {
      toast.error('No se pudo eliminar')
    }
  }

  return (
    <div className="em-fade-in">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h2 className="fw-bold text-em-blue mb-0">Gestión de lecciones</h2>
        <div className="d-flex gap-2">
          <select className="form-select" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
          </select>
          <button className="btn btn-em-primary text-nowrap" onClick={openCreate} disabled={!selectedCourse}>
            <i className="bi bi-plus-lg me-1"></i>Nueva lección
          </button>
        </div>
      </div>

      {loading ? <Loader /> : (
        <div className="em-card p-0 overflow-hidden">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr><th>#</th><th>Título</th><th>Duración</th><th className="text-end">Acciones</th></tr>
            </thead>
            <tbody>
              {lessons.map((l) => (
                <tr key={l.id}>
                  <td>{l.orden}</td>
                  <td className="fw-semibold">{l.titulo}</td>
                  <td>{l.duracion}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openEdit(l)}><i className="bi bi-pencil"></i></button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(l.id)}><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 rounded-4">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{editingId ? 'Editar lección' : 'Nueva lección'}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body row g-3">
                  <div className="col-md-8">
                    <label className="form-label fw-semibold">Título</label>
                    <input className="form-control" required value={form.titulo}
                      onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Orden</label>
                    <input type="number" className="form-control" value={form.orden}
                      onChange={(e) => setForm({ ...form, orden: Number(e.target.value) })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Explicación</label>
                    <textarea className="form-control" rows="4" required value={form.explicacion}
                      onChange={(e) => setForm({ ...form, explicacion: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Duración</label>
                    <input className="form-control" placeholder="Ej. 15 min" value={form.duracion}
                      onChange={(e) => setForm({ ...form, duracion: e.target.value })} />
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
