import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'todo-list:theme'
const THEME_COLOR = {
  light: '#f6f6f4',
  dark: '#1c1917',
} as const

type Theme = keyof typeof THEME_COLOR

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Приватный режим или запрет хранилища.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}

function readTheme(): Theme {
  const fromDom = document.documentElement.dataset.theme
  if (fromDom === 'dark' || fromDom === 'light') {
    return fromDom
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') {
      return stored
    }
  } catch {
    // Хранилище может быть недоступно.
  }

  return 'light'
}
