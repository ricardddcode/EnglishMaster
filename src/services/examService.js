import { supabase } from './supabaseClient'

// ===== Exámenes y resultados =====

export async function getExamsByLevel(nivel) {
  const { data, error } = await supabase
    .from('examenes')
    .select('*, preguntas(*)')
    .eq('nivel', nivel)
  if (error) throw error
  return data
}

export async function getExamById(id) {
  const { data, error } = await supabase
    .from('examenes')
    .select('*, preguntas(*)')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function createExam(exam) {
  const { data, error } = await supabase.from('examenes').insert(exam).select().single()
  if (error) throw error
  return data
}

export async function updateExam(id, changes) {
  const { data, error } = await supabase.from('examenes').update(changes).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteExam(id) {
  const { error } = await supabase.from('examenes').delete().eq('id', id)
  if (error) throw error
}

export async function saveExamResult({ usuarioId, examenId, nota, correctas, incorrectas, tiempoSegundos }) {
  const { data, error } = await supabase
    .from('resultados')
    .insert({
      usuario_id: usuarioId,
      examen_id: examenId,
      nota,
      respuestas_correctas: correctas,
      respuestas_incorrectas: incorrectas,
      tiempo_segundos: tiempoSegundos
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getResultsByUser(usuarioId) {
  const { data, error } = await supabase
    .from('resultados')
    .select('*, examenes(*)')
    .eq('usuario_id', usuarioId)
    .order('creado_en', { ascending: false })
  if (error) throw error
  return data
}

export async function getAllResults() {
  const { data, error } = await supabase
    .from('resultados')
    .select('*, examenes(*), usuarios(*)')
    .order('creado_en', { ascending: false })
  if (error) throw error
  return data
}
