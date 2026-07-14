import { supabase } from './supabaseClient'

// ===== Ejercicios y preguntas =====

export async function getExercisesByLesson(leccionId) {
  const { data, error } = await supabase
    .from('ejercicios')
    .select('*, preguntas(*)')
    .eq('leccion_id', leccionId)
  if (error) throw error
  return data
}

export async function createExercise(exercise) {
  const { data, error } = await supabase.from('ejercicios').insert(exercise).select().single()
  if (error) throw error
  return data
}

export async function updateExercise(id, changes) {
  const { data, error } = await supabase.from('ejercicios').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteExercise(id) {
  const { error } = await supabase.from('ejercicios').delete().eq('id', id)
  if (error) throw error
}

export async function createQuestion(question) {
  const { data, error } = await supabase.from('preguntas').insert(question).select().single()
  if (error) throw error
  return data
}

export async function updateQuestion(id, changes) {
  const { data, error } = await supabase.from('preguntas').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteQuestion(id) {
  const { error } = await supabase.from('preguntas').delete().eq('id', id)
  if (error) throw error
}

export async function saveAnswer({ usuarioId, preguntaId, respuesta, esCorrecta }) {
  const { error } = await supabase.from('respuestas').insert({
    usuario_id: usuarioId,
    pregunta_id: preguntaId,
    respuesta_dada: respuesta,
    es_correcta: esCorrecta
  })
  if (error) throw error
}
