import { createContext, useContext, useEffect, useState } from 'react'
import { getSettingsApi } from '../services/settingsService'

const ThemeContext = createContext()

const defaultTheme = {
  primaryColor: '#06b6d4',
  backgroundColor: '#020617',
  textColor: '#ffffff',
  cardColor: '#0f172a',
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(defaultTheme)
  const [settings, setSettings] = useState(null)

  const applyTheme = (themeValues) => {
    const root = document.documentElement

    root.style.setProperty('--primary-color', themeValues.primaryColor || '#06b6d4')
    root.style.setProperty('--background-color', themeValues.backgroundColor || '#020617')
    root.style.setProperty('--text-color', themeValues.textColor || '#ffffff')
    root.style.setProperty('--card-color', themeValues.cardColor || '#0f172a')
    root.style.setProperty('--border-color', '#334155')
    root.style.setProperty('--muted-text', '#94a3b8')
    root.style.setProperty('--muted-text-2', '#64748b')
    root.style.setProperty('--danger-color', '#ef4444')
  }

  const refreshTheme = async () => {
    try {
      const response = await getSettingsApi()
      const data = response?.data || response || {}

      const savedTheme = {
        primaryColor: data.primaryColor || '#06b6d4',
        backgroundColor: data.backgroundColor || '#020617',
        textColor: data.textColor || '#ffffff',
        cardColor: data.cardColor || '#0f172a',
      }

      setTheme(savedTheme)
      setSettings(data)
      applyTheme(savedTheme)
    } catch (error) {
      console.error('Failed to load theme settings:', error)
      setTheme(defaultTheme)
      setSettings(null)
      applyTheme(defaultTheme)
    }
  }

  useEffect(() => {
    refreshTheme()
  }, [])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        settings,
        setSettings,
        applyTheme,
        refreshTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}