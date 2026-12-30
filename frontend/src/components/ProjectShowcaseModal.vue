<template>
  <Teleport to="body">
    <div
      v-if="project && showcase"
      class="showcase-mask"
      role="presentation"
      @click="emit('close')"
    >
      <div
        class="showcase-panel"
        role="dialog"
        aria-modal="true"
        :aria-label="project.name"
        @click.stop
      >
        <header class="showcase-head">
          <div class="showcase-title-wrap">
            <div class="showcase-title-row">
              <h2>{{ project.name }}</h2>
              <span class="showcase-period mono">{{ project.period }}</span>
            </div>
            <p v-if="showcase.tagline" class="showcase-tagline">{{ showcase.tagline }}</p>
          </div>

          <div class="showcase-head-actions">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener"
              class="showcase-ext-link"
            >{{ t('about.visit') }}</a>
            <a
              v-if="project.repo"
              :href="project.repo"
              target="_blank"
              rel="noopener"
              class="showcase-ext-link"
            >{{ t('about.source') }}</a>
            <a
              v-if="project.download"
              :href="project.download"
              target="_blank"
              rel="noopener"
              class="showcase-ext-link primary"
            >{{ t('about.download') }}</a>
            <button
              type="button"
              class="showcase-close"
              :aria-label="t('about.showcaseClose')"
              @click="emit('close')"
            >
              ×
            </button>
          </div>
        </header>

        <div class="showcase-body">
          <div v-if="gallery.length" class="showcase-gallery">
            <div class="showcase-stage">
              <img
                v-if="currentShot"
                :src="currentShot.src"
                :alt="currentShot.title || project.name"
                class="showcase-main-img"
              />
              <button
                v-if="gallery.length > 1"
                type="button"
                class="stage-nav prev"
                :aria-label="t('about.showcasePrev')"
                @click="step(-1)"
              >
                ‹
              </button>
              <button
                v-if="gallery.length > 1"
                type="button"
                class="stage-nav next"
                :aria-label="t('about.showcaseNext')"
                @click="step(1)"
              >
                ›
              </button>
              <div class="stage-overlay-bar">
                <span class="stage-counter mono">{{ activeIndex + 1 }} / {{ gallery.length }}</span>
                <a
                  v-if="currentShot"
                  :href="currentShot.src"
                  target="_blank"
                  rel="noopener"
                  class="stage-raw-link"
                >{{ t('about.showcaseOpenRaw') }} ↗</a>
              </div>
            </div>

            <div v-if="currentShot" class="showcase-caption">
              <strong>{{ currentShot.title }}</strong>
              <p>{{ currentShot.caption }}</p>
            </div>

            <div v-if="gallery.length > 1" class="showcase-thumbs" role="tablist">
              <button
                v-for="(shot, idx) in gallery"
                :key="shot.src"
                type="button"
                role="tab"
                class="thumb-item"
                :class="{ active: idx === activeIndex }"
                :aria-selected="idx === activeIndex"
                :title="shot.title"
                @click="activeIndex = idx"
              >
                <img
                  :src="shot.src"
                  :alt="shot.title"
                  :class="{ portrait: showcase.portrait }"
                  loading="lazy"
                />
                <span>{{ shot.title }}</span>
              </button>
            </div>
          </div>

          <section class="showcase-info">
            <p v-if="showcase.intro" class="showcase-intro">{{ showcase.intro }}</p>

            <div v-if="showcase.metrics?.length" class="showcase-metrics-wrap">
              <h3 class="showcase-subhead mono">
                <span class="prompt">#</span> {{ t('about.showcaseMetricsTitle') }}
              </h3>
              <div class="showcase-metrics">
                <div
                  v-for="(m, idx) in showcase.metrics"
                  :key="idx"
                  class="metric-card"
                >
                  <span class="metric-value mono">{{ m.value }}</span>
                  <span class="metric-label">{{ m.label }}</span>
                </div>
              </div>
            </div>

            <div v-if="showcase.architecture" class="showcase-arch-wrap">
              <h3 class="showcase-subhead mono">
                <span class="prompt">#</span> {{ showcase.architecture.title || t('about.showcaseArchTitle') }}
              </h3>
              <div v-if="showcase.architecture.diagram?.src" class="arch-diagram-box">
                <img
                  :src="showcase.architecture.diagram.src"
                  :alt="showcase.architecture.diagram.alt || project.name"
                  class="arch-diagram-img"
                  loading="lazy"
                />
                <div class="arch-diagram-bar">
                  <span class="arch-diagram-caption">{{ showcase.architecture.diagram.caption }}</span>
                  <a
                    :href="showcase.architecture.diagram.src"
                    target="_blank"
                    rel="noopener"
                    class="arch-raw-link"
                  >{{ t('about.showcaseArchZoom') }} ↗</a>
                </div>
              </div>
              <div v-if="showcase.architecture.layers?.length" class="arch-layers">
                <article
                  v-for="(layer, idx) in showcase.architecture.layers"
                  :key="idx"
                  class="arch-layer-card"
                >
                  <div class="arch-layer-head">
                    <strong>{{ layer.name }}</strong>
                    <span v-if="layer.tech" class="arch-layer-tech mono">{{ layer.tech }}</span>
                  </div>
                  <p>{{ layer.desc }}</p>
                </article>
              </div>
            </div>

            <div v-if="showcase.highlights?.length" class="showcase-highlights-wrap">
              <h3 class="showcase-subhead mono">
                <span class="prompt">#</span> {{ t('about.showcaseHighlightsTitle') }}
              </h3>
              <div class="showcase-highlights">
                <article
                  v-for="(item, idx) in showcase.highlights"
                  :key="idx"
                  class="highlight-card"
                >
                  <h4>{{ item.title }}</h4>
                  <p>{{ item.desc }}</p>
                </article>
              </div>
            </div>

            <div v-if="project.tech?.length" class="showcase-stack-wrap">
              <h3 class="showcase-subhead mono">
                <span class="prompt">#</span> {{ t('about.showcaseStackTitle') }}
              </h3>
              <div class="showcase-tech-list">
                <span
                  v-for="tid in project.tech"
                  :key="tid"
                  class="showcase-tech-chip"
                  :style="{ '--node-color': techById[tid]?.color }"
                >
                  {{ techById[tid]?.name || tid }}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useLocale } from '../composables/useLocale.js'

const props = defineProps({
  project: { type: Object, default: null },
  techById: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['close'])

const { t } = useLocale()
const activeIndex = ref(0)

const showcase = computed(() => props.project?.showcase || null)
const gallery = computed(() => showcase.value?.gallery || [])
const currentShot = computed(() => gallery.value[activeIndex.value] || gallery.value[0] || null)

function step(delta) {
  const len = gallery.value.length
  if (len <= 1) return
  activeIndex.value = (activeIndex.value + delta + len) % len
}

function onKeydown(event) {
  if (!props.project || !showcase.value) return
  if (event.key === 'Escape') {
    emit('close')
  } else if (event.key === 'ArrowLeft') {
    step(-1)
  } else if (event.key === 'ArrowRight') {
    step(1)
  }
}

function setScrollLock(locked) {
  if (typeof document === 'undefined') return
  document.body.style.overflow = locked ? 'hidden' : ''
}

watch(
  () => props.project?.id,
  (nextId) => {
    activeIndex.value = 0
    setScrollLock(Boolean(nextId && props.project?.showcase))
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  setScrollLock(false)
})
</script>

<style scoped>
.showcase-mask {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(9, 13, 22, 0.72);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  padding: 1.25rem;
}

.showcase-panel {
  width: min(64rem, 100%);
  max-height: min(92vh, 58rem);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  border: 1px solid var(--line-strong);
  background: var(--surface-solid);
  color: var(--ink);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.showcase-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--line);
  background: var(--panel-grad);
}

.showcase-title-wrap {
  min-width: 0;
}

.showcase-title-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.showcase-title-row h2 {
  margin: 0;
  font-size: 1.2rem;
  font-family: var(--font-display);
}

.showcase-period {
  font-size: 0.78rem;
  color: var(--muted);
}

.showcase-tagline {
  margin: 0.25rem 0 0;
  font-size: 0.88rem;
  color: var(--accent);
  font-weight: 500;
}

.showcase-head-actions {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-shrink: 0;
  flex-wrap: wrap;
}

.showcase-ext-link {
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--chip-bg);
  color: var(--ink);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s, color 0.15s;
}

.showcase-ext-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.showcase-ext-link.primary {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
}

.showcase-close {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--chip-bg);
  color: var(--muted);
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.showcase-close:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.showcase-body {
  overflow-y: auto;
  padding: 1.15rem 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.showcase-gallery {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.showcase-stage {
  position: relative;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #0b1220;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.showcase-main-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.stage-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(15, 23, 42, 0.65);
  color: #f8fafc;
  font-size: 1.45rem;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.15s, border-color 0.15s;
}

.stage-nav:hover {
  background: rgba(15, 23, 42, 0.9);
  border-color: var(--accent);
}

.stage-nav.prev { left: 0.75rem; }
.stage-nav.next { right: 0.75rem; }

.stage-overlay-bar {
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.65rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}

.stage-counter,
.stage-raw-link {
  pointer-events: auto;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #e2e8f0;
  font-size: 0.75rem;
  text-decoration: none;
}

.stage-raw-link:hover {
  border-color: var(--accent);
  color: #5eead4;
}

.showcase-caption {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--stat-bg);
}

.showcase-caption strong {
  display: block;
  font-size: 0.94rem;
  margin-bottom: 0.2rem;
}

.showcase-caption p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.showcase-thumbs {
  display: flex;
  gap: 0.55rem;
  overflow-x: auto;
  padding-bottom: 0.2rem;
}

.thumb-item {
  flex: 0 0 132px;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--node-bg);
  color: var(--muted);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.15s;
}

.thumb-item img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 6px;
  display: block;
  background: #0b1220;
}

.thumb-item img.portrait {
  object-fit: contain;
}

.thumb-item span {
  font-size: 0.72rem;
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.thumb-item.active,
.thumb-item:hover {
  border-color: var(--accent);
  color: var(--ink);
}

.thumb-item.active {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 22%, transparent);
}

.showcase-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 0.25rem;
  border-top: 1px dashed var(--line);
}

.showcase-intro {
  margin: 0;
  font-size: 0.93rem;
  line-height: 1.7;
  color: var(--prose-ink);
}

.showcase-subhead {
  margin: 0 0 0.55rem;
  font-size: 0.88rem;
  color: var(--ink);
}

.prompt {
  color: var(--accent);
}

.mono {
  font-family: ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace;
}

.showcase-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
  gap: 0.65rem;
}

.metric-card {
  padding: 0.65rem 0.8rem;
  border-radius: 10px;
  border: 1px dashed var(--line);
  background: var(--stat-bg);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.metric-value {
  font-size: 1rem;
  font-weight: 700;
  color: var(--accent);
}

.metric-label {
  font-size: 0.78rem;
  color: var(--muted);
}

.arch-diagram-box {
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #0b1220;
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.arch-diagram-img {
  width: 100%;
  height: auto;
  display: block;
}

.arch-diagram-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.55rem 0.85rem;
  background: var(--stat-bg);
  border-top: 1px solid var(--line);
}

.arch-diagram-caption {
  font-size: 0.8rem;
  color: var(--muted);
}

.arch-raw-link {
  flex-shrink: 0;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  padding: 0.18rem 0.6rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--line));
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.arch-raw-link:hover {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.arch-layers {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.arch-layer-card {
  padding: 0.68rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  background: var(--node-bg);
}

.arch-layer-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.45rem 0.75rem;
  margin-bottom: 0.22rem;
}

.arch-layer-head strong {
  font-size: 0.88rem;
  color: var(--ink);
}

.arch-layer-tech {
  font-size: 0.75rem;
  color: var(--accent);
}

.arch-layer-card p {
  margin: 0;
  font-size: 0.81rem;
  line-height: 1.55;
  color: var(--muted);
}

.showcase-highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.highlight-card {
  padding: 0.75rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--node-bg);
}

.highlight-card h4 {
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
  color: var(--accent);
}

.highlight-card p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--muted);
}

.showcase-tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.showcase-tech-chip {
  padding: 0.18rem 0.55rem;
  border-radius: 6px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--node-color, var(--accent));
  background: color-mix(in srgb, var(--node-color, #64748b) 10%, var(--mini-mix));
  font-size: 0.76rem;
}

@media (max-width: 640px) {
  .showcase-mask {
    padding: 0.5rem;
  }
  .showcase-head {
    flex-direction: column;
    gap: 0.65rem;
  }
  .showcase-highlights {
    grid-template-columns: 1fr;
  }
  .arch-diagram-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .thumb-item {
    flex: 0 0 108px;
  }
}
</style>
