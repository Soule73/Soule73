// Carbon themes offered by the toggle. g10 is the default; g100 is dark.
export type Theme = 'g10' | 'g100'

export const THEME_STORAGE_KEY = 'theme'

export const DARK_QUERY = '(prefers-color-scheme: dark)'

// Runs in <head> before the first paint: applies the remembered theme (or the
// system preference) and flags that JavaScript is available, so the
// scroll-linked styles never flash for visitors without it.
export const themeBootScript = `(() => {
  const root = document.documentElement;
  root.classList.add('js');
  let theme = null;
  try { theme = localStorage.getItem('${THEME_STORAGE_KEY}'); } catch {}
  if (theme !== 'g10' && theme !== 'g100') theme = matchMedia('${DARK_QUERY}').matches ? 'g100' : 'g10';
  root.dataset.theme = theme;
})()`

export const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode): the theme still applies.
  }
}

export const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'g100' ? 'g100' : 'g10'
