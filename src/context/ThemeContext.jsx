import { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('em-theme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light')
    document.body.classList.toggle('em-dark', darkMode)
    localStorage.setItem('em-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  function toggleTheme() {
    setDarkMode((prev) => !prev)
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>{children}</ThemeContext.Provider>
  )
}
