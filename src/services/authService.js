import { supabase } from './supabaseClient'

// ===== Servicio de autenticación =====
// Encapsula todas las llamadas a Supabase Auth para mantener
// los componentes limpios y desacoplados de la implementación.

export async function signUp({ email, password, fullName }) {
  // El registro en la tabla "usuarios" lo crea automáticamente el trigger
  // "on_auth_user_created" en la base de datos (ver database/schema.sql),
  // ya que no siempre hay una sesión activa en este punto (p. ej. si el
  // proyecto de Supabase tiene "Confirm email" activado).
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName }
    }
  })
  if (error) throw error
  return data
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`
  })
  if (error) throw error
}

export async function updatePassword(newPassword) {
  const { error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw error
}

export async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}
