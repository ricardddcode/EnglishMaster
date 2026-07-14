import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getClassById,
  getClassStudents,
  addStudentToClass,
  removeStudentFromClass,
  getClassCourses,
  assignCourseToClass,
  removeCourseFromClass
} from '../../services/classService'
import { getAllUsers } from '../../services/profileService'
import { getCourses } from '../../services/courseService'
import { useToast } from '../../hooks/useToast'
import Loader from '../../components/Loader'

// Panel de asignación: matricula estudiantes en la clase y le asigna
// cursos del catálogo, con fecha límite opcional para cada curso.
export default function AdminClassDetail() {
  const { id } = useParams()
  const toast = useToast()

  const [clase, setClase] = useState(null)
  const [loading, setLoading] = useState(true)

  const [students, setStudents] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [studentToAdd, setStudentToAdd] = useState('')

  const [classCourses, setClassCourses] = useState([])
  const [allCourses, setAllCourses] = useState([])
  const [courseToAdd, setCourseToAdd] = useState('')
  const [dueDate, setDueDate] = useState('')

  function loadAll() {
    setLoading(true)
    Promise.all([
      getClassById(id),
      getClassStudents(id),
      getAllUsers(),
      getClassCourses(id),
      getCourses()
    ])
      .then(([c, s, u, cc, ac]) => {
        setClase(c)
        setStudents(s)
        setAllUsers(u.filter((usr) => usr.rol !== 'admin'))
        setClassCourses(cc)
        setAllCourses(ac)
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadAll, [id])

  const enrolledIds = new Set(students.map((s) => s.usuario?.id))
  const assignedCourseIds = new Set(classCourses.map((cc) => cc.curso?.id))
  const availableStudents = allUsers.filter((u) => !enrolledIds.has(u.id))
  const availableCourses = allCourses.filter((c) => !assignedCourseIds.has(c.id))

  async function handleAddStudent(e) {
    e.preventDefault()
    if (!studentToAdd) return
    try {
      await addStudentToClass(id, studentToAdd)
      toast.success('Estudiante matriculado')
      setStudentToAdd('')
      loadAll()
    } catch (err) {
      toast.error(err.message || 'No se pudo matricular al estudiante')
    }
  }

  async function handleRemoveStudent(usuarioId) {
    if (!confirm('¿Quitar a este estudiante de la clase?')) return
    try {
      await removeStudentFromClass(id, usuarioId)
      toast.success('Estudiante removido')
      loadAll()
    } catch (err) {
      toast.error('No se pudo remover al estudiante')
    }
  }

  async function handleAssignCourse(e) {
    e.preventDefault()
    if (!courseToAdd) return
    try {
      await assignCourseToClass(id, courseToAdd, dueDate || null)
      toast.success('Curso asignado a la clase')
      setCourseToAdd('')
      setDueDate('')
      loadAll()
    } catch (err) {
      toast.error(err.message || 'No se pudo asignar el curso')
    }
  }

  async function handleRemoveCourse(cursoId) {
    if (!confirm('¿Quitar este curso de la clase?')) return
    try {
      await removeCourseFromClass(id, cursoId)
      toast.success('Curso removido de la clase')
      loadAll()
    } catch (err) {
      toast.error('No se pudo remover el curso')
    }
  }

  if (loading) return <Loader />
  if (!clase) return null

  return (
    <div className="em-fade-in">
      <Link to="/admin/clases" className="text-decoration-none fw-semibold text-em-blue d-inline-block mb-3">
        <i className="bi bi-arrow-left me-1"></i>Volver a clases
      </Link>

      <div className="em-card mb-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <h2 className="fw-bold text-em-blue mb-1">{clase.nombre}</h2>
            <p className="text-muted mb-2">{clase.descripcion || 'Sin descripción.'}</p>
            <span className="badge bg-em-yellow text-em-blue me-2">{clase.nivel}</span>
            <span className="badge bg-light text-dark border">Código: {clase.codigo_acceso}</span>
          </div>
          <div className="text-end">
            <p className="mb-0 text-muted small">Profesor</p>
            <p className="fw-semibold mb-0">{clase.profesor?.nombre || 'Sin asignar'}</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Estudiantes */}
        <div className="col-lg-6">
          <div className="em-card h-100">
            <h5 className="fw-bold mb-3"><i className="bi bi-people me-2"></i>Estudiantes ({students.length})</h5>

            <form className="d-flex gap-2 mb-3" onSubmit={handleAddStudent}>
              <select className="form-select" value={studentToAdd} onChange={(e) => setStudentToAdd(e.target.value)}>
                <option value="">Selecciona un estudiante...</option>
                {availableStudents.map((u) => (
                  <option key={u.id} value={u.id}>{u.nombre} ({u.correo})</option>
                ))}
              </select>
              <button className="btn btn-em-primary text-nowrap" type="submit" disabled={!studentToAdd}>
                <i className="bi bi-plus-lg"></i>
              </button>
            </form>

            {students.length === 0 ? (
              <p className="text-muted small mb-0">Todavía no hay estudiantes matriculados.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {students.map((s) => (
                  <li key={s.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={s.usuario?.foto_url || 'https://api.dicebear.com/7.x/initials/svg?seed=' + (s.usuario?.nombre || 'U')}
                        alt="avatar" width="32" height="32" className="rounded-circle"
                      />
                      <div>
                        <p className="fw-semibold mb-0 small">{s.usuario?.nombre}</p>
                        <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>{s.usuario?.correo}</p>
                      </div>
                    </div>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveStudent(s.usuario?.id)}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Cursos asignados */}
        <div className="col-lg-6">
          <div className="em-card h-100">
            <h5 className="fw-bold mb-3"><i className="bi bi-journal-bookmark me-2"></i>Cursos asignados ({classCourses.length})</h5>

            <form className="row g-2 mb-3" onSubmit={handleAssignCourse}>
              <div className="col-12">
                <select className="form-select" value={courseToAdd} onChange={(e) => setCourseToAdd(e.target.value)}>
                  <option value="">Selecciona un curso...</option>
                  {availableCourses.map((c) => (
                    <option key={c.id} value={c.id}>{c.titulo} · {c.nivel}</option>
                  ))}
                </select>
              </div>
              <div className="col-8">
                <input type="date" className="form-control" value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)} placeholder="Fecha límite (opcional)" />
              </div>
              <div className="col-4">
                <button className="btn btn-em-primary w-100" type="submit" disabled={!courseToAdd}>
                  <i className="bi bi-plus-lg me-1"></i>Asignar
                </button>
              </div>
            </form>

            {classCourses.length === 0 ? (
              <p className="text-muted small mb-0">Todavía no se han asignado cursos a esta clase.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {classCourses.map((cc) => (
                  <li key={cc.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                    <div>
                      <p className="fw-semibold mb-0 small">{cc.curso?.titulo}</p>
                      <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>
                        {cc.curso?.nivel}
                        {cc.fecha_limite && <> · Límite: {new Date(cc.fecha_limite).toLocaleDateString()}</>}
                      </p>
                    </div>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveCourse(cc.curso?.id)}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
