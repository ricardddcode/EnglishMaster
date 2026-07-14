import { useEffect, useState } from 'react'
import { getCourses } from '../../services/courseService'
import { getLessonsByCourse } from '../../services/lessonService'
import { getExercisesByLesson, createExercise, deleteExercise, createQuestion, updateQuestion } from '../../services/exerciseService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

const TIPOS = [
  { value: 'seleccion_multiple', label: 'Selección múltiple' },
  { value: 'completar', label: 'Completar espacios' },
  { value: 'relacionar', label: 'Relacionar palabras' },
  { value: 'ordenar', label: 'Ordenar oraciones' },
  { value: 'traducir', label: 'Traducir frases' }
]

const emptyForm = { tipo: 'seleccion_multiple', enunciado: '', opciones: '', respuesta_correcta: '', pares: '' }

// Gestión de ejercicios y preguntas, filtrados por curso y lección
export default function AdminQuestions() {
  const [courses, setCourses] = useState([])
  const [lessons, setLessons] = useState([])
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedLesson, setSelectedLesson] = useState('')
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const toast = useToast()

  useEffect(() => {
    getCourses().then((data) => {
      setCourses(data)
      if (data.length) setSelectedCourse(data[0].id)
    })
  }, [])

  useEffect(() => {
    if (!selectedCourse) return
    getLessonsByCourse(selectedCourse).then((data) => {
      setLessons(data)
      setSelectedLesson(data[0]?.id || '')
    })
  }, [selectedCourse])

  function loadExercises() {
    if (!selectedLesson) return
    setLoading(true)
    getExercisesByLesson(selectedLesson).then(setExercises).finally(() => setLoading(false))
  }

  useEffect(loadExercises, [selectedLesson])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const exercise = await createExercise({ leccion_id: selectedLesson, tipo: form.tipo })
      await createQuestion({
        ejercicio_id: exercise.id,
        enunciado: form.enunciado,
        opciones: form.tipo === 'seleccion_multiple' ? form.opciones.split(',').map((o) => o.trim()) : null,
        pares: form.tipo === 'relacionar'
          ? form.pares
              .split('\n')
              .map((line) => line.split('='))
              .filter(([izquierda, derecha]) => izquierda?.trim() && derecha?.trim())
              .map(([izquierda, derecha]) => ({ izquierda: izquierda.trim(), derecha: derecha.trim() }))
          : null,
        palabras: form.tipo === 'ordenar' ? form.respuesta_correcta.trim().split(/\s+/) : null,
        respuesta_correcta: form.tipo === 'relacionar' ? null : form.respuesta_correcta
      })
      toast.success('Ejercicio creado')
      setShowModal(false)
      setForm(emptyForm)
      loadExercises()
    } catch (err) {
      toast.error(err.message || 'Error creando el ejercicio')
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este ejercicio?')) return
    try {
      await deleteExercise(id)
      toast.success('Ejercicio eliminado')
      loadExercises()
    } catch (err) {
      toast.error('No se pudo eliminar')
    }
  }

  return (
    <div className="em-fade-in">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h2 className="fw-bold text-em-blue mb-0">Gestión de preguntas</h2>
        <div className="d-flex gap-2 flex-wrap">
          <select className="form-select" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
          </select>
          <select className="form-select" value={selectedLesson} onChange={(e) => setSelectedLesson(e.target.value)}>
            {lessons.map((l) => <option key={l.id} value={l.id}>{l.titulo}</option>)}
          </select>
          <button className="btn btn-em-primary text-nowrap" onClick={() => setShowModal(true)} disabled={!selectedLesson}>
            <i className="bi bi-plus-lg me-1"></i>Nueva pregunta
          </button>
        </div>
      </div>

      {loading ? <Loader /> : (
        <div className="em-card p-0 overflow-hidden">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr><th>Tipo</th><th>Enunciado</th><th className="text-end">Acciones</th></tr>
            </thead>
            <tbody>
              {exercises.map((ex) => (
                <tr key={ex.id}>
                  <td><span className="badge bg-em-yellow text-em-blue">{TIPOS.find((t) => t.value === ex.tipo)?.label}</span></td>
                  <td>{ex.preguntas?.[0]?.enunciado}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(ex.id)}><i className="bi bi-trash"></i></button>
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
                <h5 className="modal-title fw-bold">Nueva pregunta</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Tipo de ejercicio</label>
                    <select className="form-select" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
                      {TIPOS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Enunciado</label>
                    <textarea className="form-control" rows="2" required value={form.enunciado}
                      onChange={(e) => setForm({ ...form, enunciado: e.target.value })} />
                  </div>
                  {form.tipo === 'seleccion_multiple' && (
                    <div className="col-12">
                      <label className="form-label fw-semibold">Opciones (separadas por coma)</label>
                      <input className="form-control" placeholder="Opción 1, Opción 2, Opción 3"
                        value={form.opciones} onChange={(e) => setForm({ ...form, opciones: e.target.value })} />
                    </div>
                  )}
                  {form.tipo === 'relacionar' && (
                    <div className="col-12">
                      <label className="form-label fw-semibold">Pares a relacionar (uno por línea, formato: palabra = traducción)</label>
                      <textarea className="form-control" rows="4" required placeholder={'dog = perro\ncat = gato'}
                        value={form.pares} onChange={(e) => setForm({ ...form, pares: e.target.value })} />
                    </div>
                  )}
                  {form.tipo !== 'relacionar' && (
                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        {form.tipo === 'ordenar' ? 'Oración correcta (en el orden correcto)' : 'Respuesta correcta'}
                      </label>
                      <input className="form-control" required value={form.respuesta_correcta}
                        onChange={(e) => setForm({ ...form, respuesta_correcta: e.target.value })} />
                    </div>
                  )}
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
