import { useEffect, useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.dataset.theme = 'dark'
    } else {
      delete root.dataset.theme
    }
  }, [dark])

  function toggleTheme() {
    setDark((current) => !current)
  }

  return { dark, toggleTheme }
}
