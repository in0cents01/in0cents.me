import { useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(false)

  function toggleTheme() {
    setDark((current) => !current)
  }

  return { dark, theme: dark ? 'dark' : 'light', toggleTheme }
}
