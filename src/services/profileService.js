import { supabase } from './supabaseClient'

// ===== Perfil de usuario, XP, insignias y ranking =====

// IMPORTANTE: se usa maybeSingle() en vez de single(). single() lanza un
// error 406 ("Cannot coerce the result to a single JSON object") cuando la
// fila todavía no existe en "usuarios" (por ejemplo si el trigger
// on_auth_user_created no llegó a crearla). maybeSingle() simplemente
// devuelve null en ese caso, sin romper la petición.
export async function getProfile(userId) {
  const { data, error } = await supabase.from('usuarios').select('*').eq('id', userId).maybeSingle()
  if (error) throw error
  return data
}

// Se asegura de que exista la fila de perfil para el usuario autenticado.
// Si getProfile no encuentra nada (perfil "huérfano" porque el trigger de
// Supabase no corrió), la crea aquí mismo con los datos del auth.user.
// Esto es lo que "autocura" el error 406 en cadena que rompía AuthContext.
export async function ensureProfile(authUser) {
  if (!authUser) return null

  const existing = await getProfile(authUser.id)
  if (existing) return existing

  const { data, error } = await supabase
    .from('usuarios')
    .upsert(
      {
        id: authUser.id,
        nombre: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Usuario',
        correo: authUser.email,
        nivel: 'A1',
        xp: 0
      },
      { onConflict: 'id' }
    )
    .select()
    .maybeSingle()
  if (error) throw error
  return data
}

export async function updateProfile(userId, changes) {
  const { data, error } = await supabase
    .from('usuarios')
    .update(changes)
    .eq('id', userId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function uploadAvatar(userId, file) {
  const filePath = `${userId}/avatar-${Date.now()}.${file.name.split('.').pop()}`
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, { upsert: true })
  if (uploadError) throw uploadError

  const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
  await updateProfile(userId, { foto_url: data.publicUrl })
  return data.publicUrl
}

export async function getUserBadges(userId) {
  const { data, error } = await supabase
    .from('insignias')
    .select('*')
    .eq('usuario_id', userId)
  if (error) throw error
  return data
}

export async function getRanking(limit = 20) {
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, nombre, foto_url, xp, nivel')
    .order('xp', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data
}

export async function getAllUsers() {
  const { data, error } = await supabase.from('usuarios').select('*').order('creado_en', { ascending: false })
  if (error) throw error
  return data
}

export async function updateUserRole(userId, rol) {
  const { data, error } = await supabase.from('usuarios').update({ rol }).eq('id', userId).select().single()
  if (error) throw error
  return data
}

export async function deleteUser(userId) {
  const { error } = await supabase.from('usuarios').delete().eq('id', userId)
  if (error) throw error
}
