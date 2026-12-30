<template>
  <div class="float-settings-root" ref="rootRef">
    <!-- 展开设置面板 -->
    <Transition name="float-pop">
      <div
        v-if="open"
        class="float-panel"
        role="dialog"
        :aria-label="isEn ? 'Site Appearance Settings' : '站点外观与设置'"
      >
        <div class="float-panel-head">
          <strong>{{ isEn ? 'Appearance' : '外观设置' }}</strong>
          <button type="button" class="float-close" @click="open = false" aria-label="Close">×</button>
        </div>

        <!-- 昼夜模式 -->
        <div class="float-row">
          <span class="float-label">{{ isEn ? 'Mode' : '明暗模式' }}</span>
          <button type="button" class="float-pill-btn" @click="toggleTheme">
            {{ isDark ? (isEn ? '🌙 Dark' : '🌙 深色') : (isEn ? '☀️ Light' : '☀️ 浅色') }}
          </button>
        </div>

        <!-- 3 套主题色系 -->
        <div class="float-row">
          <span class="float-label">{{ t('theme.accentLabel') }}</span>
          <div class="float-swatches">
            <button
              v-for="item in accents"
              :key="item.id"
              type="button"
              class="accent-dot"
              :class="{ active: accent === item.id }"
              :style="{ '--swatch': isDark ? item.swatchDark : item.swatch }"
              :title="t(`theme.${item.id}`)"
              @click="setAccent(item.id)"
            ></button>
          </div>
        </div>

        <!-- 语言切换 -->
        <div class="float-row">
          <span class="float-label">{{ t('lang.label') }}</span>
          <button type="button" class="float-pill-btn" @click="toggleLocale">
            {{ isEn ? 'English → 中文' : '中文 → English' }}
          </button>
        </div>

        <!-- 页底萌宠开关 -->
        <div class="float-row">
          <span class="float-label">{{ isEn ? 'Footer Pets' : '页底萌宠' }}</span>
          <button
            type="button"
            class="float-switch"
            :class="{ on: showPets }"
            :aria-pressed="showPets"
            @click="togglePets"
          >
            <span class="switch-knob"></span>
          </button>
        </div>

        <!-- Hero 背景风格 -->
        <div class="float-row">
          <span class="float-label">{{ isEn ? 'Hero Style' : '首屏背景' }}</span>
          <div class="float-seg">
            <button
              type="button"
              :class="{ active: wallpaperMode === 'photo' }"
              @click="setWallpaperMode('photo')"
            >{{ isEn ? 'Photo' : '壁纸' }}</button>
            <button
              type="button"
              :class="{ active: wallpaperMode === 'vector' }"
              @click="setWallpaperMode('vector')"
            >{{ isEn ? 'Nebula' : '星云' }}</button>
          </div>
        </div>

        <!-- 自定义星空壁纸 URL -->
        <div v-if="wallpaperMode === 'photo'" class="float-url-block">
          <label class="float-label" for="custom-hero-bg">
            {{ isEn ? 'Custom Wallpaper URL (optional)' : '自定义壁纸 URL（可选）' }}
          </label>
          <div class="float-url-row">
            <input
              id="custom-hero-bg"
              v-model="draftUrl"
              type="url"
              :placeholder="isEn ? 'https://... or /hero-cosmos.jpg' : '输入图片链接，留空用默认星空'"
              @keydown.enter.prevent="saveUrl"
            />
            <button type="button" class="float-mini-btn" @click="saveUrl">
              {{ isEn ? 'Set' : '应用' }}
            </button>
          </div>
        </div>

        <button type="button" class="float-top-btn" @click="scrollTop">
          ↑ {{ t('common.backTop') }}
        </button>
      </div>
    </Transition>

    <!-- 悬浮触发按钮组 -->
    <div class="float-fabs">
      <button
        v-show="showTop"
        type="button"
        class="fab-btn fab-top"
        :aria-label="t('common.backTop')"
        :title="t('common.backTop')"
        @click="scrollTop"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m0 0 6 6M12 5l-6 6" />
        </svg>
      </button>

      <button
        type="button"
        class="fab-btn fab-gear"
        :class="{ active: open }"
        :aria-expanded="open"
        :aria-label="isEn ? 'Site Settings' : '展开设置菜单'"
        :title="isEn ? 'Site Settings' : '展开设置菜单'"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-1.2 1.6-1.2-1.6-3-1.9.4a7.7 7.7 0 0 0-1.5-.9L15.6 6h-3.2l-.4 1.9a7.7 7.7 0 0 0-1.5.9l-1.9-.4-1.6 3 1.6 1.2a7 7 0 0 0 0 1.8l-1.6 1.2 1.6 3 1.9-.4a7.7 7.7 0 0 0 1.5.9l.4 1.9h3.2l.4-1.9a7.7 7.7 0 0 0 1.5-.9l1.9.4 1.6-3-1.6-1.2a7 7 0 0 0 0-1.8Z"
          />
        </svg>
      </button>

      <RouterLink
        to="/about"
        class="fab-spark"
        :title="t('home.exploreAbout')"
      >
        <span aria-hidden="true">✨</span>
        <span>{{ isEn ? 'About' : '作品集' }}</span>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { useSitePrefs } from '../composables/useSitePrefs.js'
import { useTheme } from '../composables/useTheme.js'

const { t, isEn, toggleLocale } = useLocale()
const { isDark, accent, accents, toggleTheme, setAccent } = useTheme()
const {
  showPets,
  wallpaperMode,
  customWallpaperUrl,
  togglePets,
  setWallpaperMode,
  setCustomWallpaperUrl,
} = useSitePrefs()

const open = ref(false)
const showTop = ref(false)
const rootRef = ref(null)
const draftUrl = ref(customWallpaperUrl.value)

function saveUrl() {
  setCustomWallpaperUrl(draftUrl.value)
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  open.value = false
}

function onScroll() {
  showTop.value = window.scrollY > 360
}

function onDocDown(e) {
  if (!open.value) return
  if (rootRef.value && !rootRef.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('pointerdown', onDocDown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('pointerdown', onDocDown)
})
</script>

<style scoped>
.float-settings-root {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right, 0px));
  bottom: max(1.15rem, calc(env(safe-area-inset-bottom, 0px) + 0.8rem));
  z-index: 70;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.7rem;
}

.float-fabs {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.55rem;
}

.fab-btn {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: var(--surface-solid);
  color: var(--ink);
  box-shadow: var(--shadow-lg);
  display: grid;
  place-items: center;
  padding: 0;
  transition: transform 0.22s ease, border-color 0.2s ease, color 0.2s ease;
}

.fab-btn svg {
  width: 1.2rem;
  height: 1.2rem;
}

.fab-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

.fab-gear svg {
  transition: transform 0.35s ease;
}

.fab-gear:hover svg,
.fab-gear.active svg {
  transform: rotate(65deg);
}

.fab-spark {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: var(--accent-grad);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 10px 26px -8px var(--accent-ring), 0 4px 12px rgba(15, 23, 42, 0.22);
  transition: transform 0.22s ease, opacity 0.2s ease;
}

.fab-spark:hover {
  color: #ffffff;
  transform: translateY(-2px);
  opacity: 0.94;
}

.float-panel {
  width: 274px;
  border-radius: 18px;
  border: 1px solid var(--line-strong);
  background: var(--surface-solid);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(18px);
  padding: 0.95rem 1rem;
  display: grid;
  gap: 0.68rem;
}

.float-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--line);
}

.float-panel-head strong {
  font-size: 0.92rem;
}

.float-close {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 1.25rem;
  line-height: 1;
  padding: 0 0.2rem;
}

.float-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.float-label {
  font-size: 0.8rem;
  color: var(--muted);
  font-weight: 500;
}

.float-swatches {
  display: inline-flex;
  gap: 0.4rem;
}

.float-pill-btn {
  border: 1px solid var(--line-strong);
  background: var(--chip-bg);
  color: var(--ink);
  border-radius: 999px;
  padding: 0.24rem 0.72rem;
  font-size: 0.76rem;
  font-weight: 600;
}

.float-pill-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.float-switch {
  width: 2.55rem;
  height: 1.42rem;
  border-radius: 999px;
  border: none;
  background: color-mix(in srgb, var(--muted) 32%, transparent);
  position: relative;
  padding: 0;
  transition: background 0.22s ease;
}

.float-switch.on {
  background: var(--accent-grad);
}

.switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  transition: transform 0.22s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.float-switch.on .switch-knob {
  transform: translateX(1.12rem);
}

.float-seg {
  display: inline-flex;
  padding: 0.16rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--ink) 6%, transparent);
}

.float-seg button {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.2rem 0.62rem;
  border-radius: 999px;
}

.float-seg button.active {
  background: var(--surface-solid);
  color: var(--accent);
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.12);
}

.float-url-block {
  display: grid;
  gap: 0.35rem;
}

.float-url-row {
  display: flex;
  gap: 0.35rem;
}

.float-url-row input {
  padding: 0.36rem 0.6rem;
  font-size: 0.76rem;
  border-radius: 9px;
}

.float-mini-btn {
  flex-shrink: 0;
  border: none;
  background: var(--accent-grad);
  color: #fff;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0 0.7rem;
  border-radius: 9px;
}

.float-top-btn {
  width: 100%;
  padding: 0.45rem;
  border-radius: 10px;
  border: 1px dashed var(--line-strong);
  background: transparent;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.float-top-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.float-pop-enter-active,
.float-pop-leave-active {
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.float-pop-enter-from,
.float-pop-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}

@media (max-width: 760px) {
  .float-settings-root {
    bottom: calc(4.8rem + env(safe-area-inset-bottom, 0px));
    right: 0.75rem;
  }
  .fab-spark {
    display: none;
  }
}
</style>
