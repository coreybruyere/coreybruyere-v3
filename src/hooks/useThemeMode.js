import useDarkMode from 'use-dark-mode'
import { theme } from '../styles/theme'

// Colors are CSS variables switched by the `dark-mode` / `light-mode` class on
// <body>, so the theme object is the same in both modes. use-dark-mode keeps
// that class and localStorage in sync when the user toggles.
export function useThemeMode() {
  const darkMode = useDarkMode()

  return {
    theme,
    darkMode,
  }
}
