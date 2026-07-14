import { createContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import { ensureProfile } from '../services/profileService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // Usuario de Supabase Auth
  const [profile, setProfile] = useState(null) // Fila de la tabla "usuarios"
  const [loading, setLoading] = useState(true)
  const [profileError, setProfileError] = useState(null)

  // Carga (y si hace falta, crea) el perfil extendido en la tabla "usuarios"
  async function loadProfile(authUser) {
    if (!authUser) {
      setProfile(null)
      setProfileError(null)
      return
    }
    try {
      const data = await ensureProfile(authUser)
      setProfile(data)
      setProfileError(null)
    } catch (err) {
      console.error('Error cargando perfil:', err.message)
      setProfile(null)
      setProfileError(err.message || 'No se pudo cargar tu perfil')
    }
  }

  async function refreshProfile() {
    if (user) await loadProfile(user)
  }

  useEffect(() => {
    // Sesión inicial
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      loadProfile(data.session?.user ?? null).finally(() => setLoading(false))
    })

    // Escucha cambios de sesión (login, logout, refresh token)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      loadProfile(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const isAdmin = profile?.rol === 'admin'

  const value = { user, profile, loading, isAdmin, profileError, refreshProfile }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
