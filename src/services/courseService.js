import { supabase } from './supabaseClient'

// ===== CRUD de cursos =====

export async function getCourses({ search = '', nivel = '' } = {}) {
  let query = supabase.from('cursos').select('*').order('creado_en', { ascending: false })
  if (search) query = query.ilike('titulo', `%${search}%`)
  if (nivel) query = query.eq('nivel', nivel)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getCourseById(id) {
  const { data, error } = await supabase.from('cursos').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Curso no encontrado')
  return data
}

export async function createCourse(course) {
  const { data, error } = await supabase.from('cursos').insert(course).select().single()
  if (error) throw error
  return data
}

export async function updateCourse(id, changes) {
  const { data, error } = await supabase.from('cursos').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteCourse(id) {
  const { error } = await supabase.from('cursos').delete().eq('id', id)
  if (error) throw error
}

export async function getEnrolledCourses(userId) {
  const { data, error } = await supabase
    .from('progreso')
    .select('*, cursos(*)')
    .eq('usuario_id', userId)
  if (error) throw error
  return data
}

export async function enrollInCourse(userId, courseId) {
  // Antes de insertar, revisamos si ya existe una fila de inscripción a
  // nivel de curso (leccion_id null) para este usuario. Esto evita el
  // error 409 (duplicate key) si el usuario ya estaba inscrito y vuelve
  // a pulsar "Inscribirme" (doble clic, recarga, etc.).
  const { data: existing, error: findError } = await supabase
    .from('progreso')
    .select('*')
    .eq('usuario_id', userId)
    .eq('curso_id', courseId)
    .is('leccion_id', null)
    .maybeSingle()
  if (findError) throw findError
  if (existing) return existing

  const { data, error } = await supabase
    .from('progreso')
    .insert({ usuario_id: userId, curso_id: courseId, porcentaje: 0 })
    .select()
    .single()
  if (error) throw error
  return data
}
