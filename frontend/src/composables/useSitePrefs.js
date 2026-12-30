import { ref } from 'vue'

const PETS_KEY = 'mohhen-show-pets'
const WALLPAPER_MODE_KEY = 'mohhen-hero-wallpaper-mode'
const WALLPAPER_URL_KEY = 'mohhen-hero-wallpaper-url'

export const DEFAULT_NIGHT_WALLPAPER = '/hero-cosmos.jpg'
export const DEFAULT_DAY_WALLPAPER = '/hero-day.jpg'
export const DEFAULT_HERO_WALLPAPER = DEFAULT_NIGHT_WALLPAPER

function readBool(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const val = localStorage.getItem(key)
    if (val === '0' || val === 'false') return false
    if (val === '1' || val === 'true') return true
  } catch {
    /* ignore */
  }
  return fallback
}

function readStr(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const val = localStorage.getItem(key)
    return val ? val : fallback
  } catch {
    /* ignore */
  }
  return fallback
}

const showPets = ref(readBool(PETS_KEY, true))
const wallpaperMode = ref(readStr(WALLPAPER_MODE_KEY, 'photo')) // 'photo' | 'vector'
const customWallpaperUrl = ref(readStr(WALLPAPER_URL_KEY, ''))

export function useSitePrefs() {
  function setShowPets(next) {
    showPets.value = Boolean(next)
    try {
      localStorage.setItem(PETS_KEY, showPets.value ? '1' : '0')
    } catch {
      /* ignore */
    }
  }

  function togglePets() {
    setShowPets(!showPets.value)
  }

  function setWallpaperMode(next) {
    wallpaperMode.value = next === 'vector' ? 'vector' : 'photo'
    try {
      localStorage.setItem(WALLPAPER_MODE_KEY, wallpaperMode.value)
    } catch {
      /* ignore */
    }
  }

  function setCustomWallpaperUrl(url) {
    const clean = String(url || '').trim()
    customWallpaperUrl.value = clean
    try {
      if (clean) localStorage.setItem(WALLPAPER_URL_KEY, clean)
      else localStorage.removeItem(WALLPAPER_URL_KEY)
    } catch {
      /* ignore */
    }
  }

  return {
    showPets,
    wallpaperMode,
    customWallpaperUrl,
    setShowPets,
    togglePets,
    setWallpaperMode,
    setCustomWallpaperUrl,
  }
}
