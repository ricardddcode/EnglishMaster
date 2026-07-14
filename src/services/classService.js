import { supabase } from './supabaseClient'

// ===== CRUD de clases =====

function randomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export async function getClasses({ search = '' } = {}) {
  let query = supabase
    .from('clases')
    .select('*, profesor:usuarios!clases_profesor_id_fkey(id, nombre, correo)')
    .order('creado_en', { ascending: false })
  if (search) query = query.ilike('nombre', `%${search}%`)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getClassById(id) {
  const { data, error } = await supabase
    .from('clases')
    .select('*, profesor:usuarios!clases_profesor_id_fkey(id, nombre, correo)')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Clase no encontrada')
  return data
}

export async function createClass(clase) {
  const payload = { ...clase, codigo_acceso: clase.codigo_acceso || randomCode() }
  const { data, error } = await supabase.from('clases').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateClass(id, changes) {
  const { data, error } = await supabase.from('clases').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteClass(id) {
  const { error } = await supabase.from('clases').delete().eq('id', id)
  if (error) throw error
}

// ===== Estudiantes matriculados en una clase =====

export async function getClassStudents(claseId) {
  const { data, error } = await supabase
    .from('clase_estudiantes')
    .select('id, asignado_en, usuario:usuarios(id, nombre, correo, nivel, xp, foto_url)')
    .eq('clase_id', claseId)
    .order('asignado_en', { ascending: false })
  if (error) throw error
  return data
}

export async function addStudentToClass(claseId, usuarioId) {
  const { data, error } = await supabase
    .from('clase_estudiantes')
    .insert({ clase_id: claseId, usuario_id: usuarioId })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function removeStudentFromClass(claseId, usuarioId) {
  const { error } = await supabase
    .from('clase_estudiantes')
    .delete()
    .eq('clase_id', claseId)
    .eq('usuario_id', usuarioId)
  if (error) throw error
}

// ===== Cursos asignados a una clase =====

export async function getClassCourses(claseId) {
  const { data, error } = await supabase
    .from('clase_cursos')
    .select('id, asignado_en, fecha_limite, curso:cursos(*)')
    .eq('clase_id', claseId)
    .order('asignado_en', { ascending: false })
  if (error) throw error
  return data
}

export async function assignCourseToClass(claseId, cursoId, fechaLimite = null) {
  const { data, error } = await supabase
    .from('clase_cursos')
    .insert({ clase_id: claseId, curso_id: cursoId, fecha_limite: fechaLimite })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function removeCourseFromClass(claseId, cursoId) {
  const { error } = await supabase
    .from('clase_cursos')
    .delete()
    .eq('clase_id', claseId)
    .eq('curso_id', cursoId)
  if (error) throw error
}

// ===== Vista del estudiante: sus clases y los cursos asignados en ellas =====

export async function getMyClasses(usuarioId) {
  const { data, error } = await supabase
    .from('clase_estudiantes')
    .select('id, clase:clases(*, profesor:usuarios!clases_profesor_id_fkey(id, nombre))')
    .eq('usuario_id', usuarioId)
  if (error) throw error
  return data
}

export async function joinClassByCode(usuarioId, codigo) {
  const { data: clase, error: findError } = await supabase
    .from('clases')
    .select('id')
    .eq('codigo_acceso', codigo.trim().toUpperCase())
    .single()
  if (findError || !clase) throw new Error('No se encontró ninguna clase con ese código')
  return addStudentToClass(clase.id, usuarioId)
}
