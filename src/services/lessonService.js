import { supabase } from './supabaseClient'

// ===== CRUD de lecciones y progreso =====

export async function getLessonsByCourse(cursoId) {
  const { data, error } = await supabase
    .from('lecciones')
    .select('*')
    .eq('curso_id', cursoId)
    .order('orden', { ascending: true })
  if (error) throw error
  return data
}

export async function getLessonById(id) {
  const { data, error } = await supabase.from('lecciones').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Lección no encontrada')
  return data
}

export async function createLesson(lesson) {
  const { data, error } = await supabase.from('lecciones').insert(lesson).select().single()
  if (error) throw error
  return data
}

export async function updateLesson(id, changes) {
  const { data, error } = await supabase.from('lecciones').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteLesson(id) {
  const { error } = await supabase.from('lecciones').delete().eq('id', id)
  if (error) throw error
}

export async function markLessonCompleted(userId, leccionId, cursoId) {
  // Registra la lección como completada
  const { error } = await supabase.from('progreso').upsert(
    {
      usuario_id: userId,
      curso_id: cursoId,
      leccion_id: leccionId,
      completada: true,
      completado_en: new Date().toISOString()
    },
    { onConflict: 'usuario_id,leccion_id' }
  )
  if (error) throw error

  // Suma XP al usuario por completar la lección
  const { error: xpError } = await supabase.rpc('sumar_xp', { p_usuario_id: userId, p_xp: 10 })
  if (xpError) console.error('Error sumando XP:', xpError.message)
}

export async function getCompletedLessons(userId, cursoId) {
  const { data, error } = await supabase
    .from('progreso')
    .select('leccion_id, completada')
    .eq('usuario_id', userId)
    .eq('curso_id', cursoId)
  if (error) throw error
  return data
}
