import { computed, onMounted, ref } from 'vue'

const THEME_KEY = 'mohhen-theme'
const ACCENT_KEY = 'mohhen-accent'
const VALID_ACCENTS = ['sky', 'teal', 'violet']
const META_COLORS = {
  sky: '#2563EB',
  teal: '#0F766E',
  violet: '#7C3AED',
}

export const ACCENT_PRESETS = [
  { id: 'sky', swatch: '#2563eb', swatchDark: '#38bdf8' },
  { id: 'teal', swatch: '#0f766e', swatchDark: '#2dd4bf' },
  { id: 'violet', swatch: '#7c3aed', swatchDark: '#a78bfa' },
]

function readDomTheme() {
  if (typeof document === 'undefined') return 'light'
  const fromDom = document.documentElement.dataset.theme
  if (fromDom === 'light' || fromDom === 'dark') return fromDom
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function readDomAccent() {
  if (typeof document === 'undefined') return 'sky'
  const fromDom = document.documentElement.dataset.accent
  return VALID_ACCENTS.includes(fromDom) ? fromDom : 'sky'
}

const theme = ref(readDomTheme())
const accent = ref(readDomAccent())
let hydrated = false

function syncMetaThemeColor() {
  if (typeof document === 'undefined') return
  const meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) return
  meta.setAttribute('content', theme.value === 'dark' ? '#090D16' : META_COLORS[accent.value] || '#2563EB')
}

function applyTheme(next) {
  theme.value = next
  document.documentElement.dataset.theme = next
  document.documentElement.classList.toggle('dark', next === 'dark')
  syncMetaThemeColor()
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    /* ignore private mode */
  }
}

function applyAccent(next) {
  const safe = VALID_ACCENTS.includes(next) ? next : 'sky'
  accent.value = safe
  document.documentElement.dataset.accent = safe
  syncMetaThemeColor()
  try {
    localStorage.setItem(ACCENT_KEY, safe)
  } catch {
    /* ignore private mode */
  }
}

function resolveInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function resolveInitialAccent() {
  try {
    const saved = localStorage.getItem(ACCENT_KEY)
    if (VALID_ACCENTS.includes(saved)) return saved
  } catch {
    /* ignore */
  }
  return 'sky'
}

export function useTheme() {
  onMounted(() => {
    if (!hydrated) {
      applyTheme(resolveInitialTheme())
      applyAccent(resolveInitialAccent())
      hydrated = true
    }
  })

  const isDark = computed(() => theme.value === 'dark')
  const label = computed(() => (isDark.value ? '切换白天' : '切换黑夜'))

  function toggleTheme() {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function setAccent(next) {
    applyAccent(next)
  }

  function cycleAccent() {
    const idx = VALID_ACCENTS.indexOf(accent.value)
    applyAccent(VALID_ACCENTS[(idx + 1) % VALID_ACCENTS.length])
  }

  return {
    theme,
    accent,
    accents: ACCENT_PRESETS,
    isDark,
    label,
    toggleTheme,
    setAccent,
    cycleAccent,
  }
}
