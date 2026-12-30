<template>
  <div class="about-cosmos-page">
    <!-- ========== 1. 贴合首页的全宽昼/夜双壁纸波浪 Hero ========== -->
    <section class="about-hero-banner" :class="{ 'is-day-hero': isDayPhoto }">
      <div class="about-hero-bg" aria-hidden="true">
        <img
          v-if="usePhotoWallpaper"
          :src="activeWallpaperSrc"
          alt=""
          class="about-hero-photo"
        />
        <div class="about-hero-scrim"></div>
        <div class="about-hero-glow a"></div>
        <div class="about-hero-glow b"></div>
      </div>

      <div class="about-hero-inner">
        <div class="about-id-card">
          <div class="about-avatar-ring">
            <img
              :src="profile.avatar || '/author-avatar-v2.jpg'"
              :alt="profile.handle || profile.name"
              class="about-avatar"
              @error="onAboutAvatarError"
            />
          </div>
          <div class="about-id-text">
            <span class="about-eyebrow mono">$ whoami · @{{ profile.handle || 'vaezxw' }} · {{ profile.location }}</span>
            <h1>{{ profile.name }}</h1>
            <p class="about-role">
              {{ profile.title }} · {{ t('about.yearsExp', { years: profile.years }) }}
            </p>
            <p class="about-tagline">{{ profile.tagline }}</p>
            <div class="about-hero-actions">
              <button type="button" class="hero-btn primary" @click="resumeStudioOpen = true">
                {{ t('about.resumeOpen') }}
              </button>
              <a :href="profile.github" target="_blank" rel="noopener" class="hero-btn">GitHub</a>
              <button type="button" class="hero-btn" @click="copyAboutField(profile.email, 'email')">
                {{ copiedAbout === 'email' ? (isEn ? 'Copied ✓' : '已复制 ✓') : profile.email }}
              </button>
              <button v-if="profile.wechat" type="button" class="hero-btn" @click="copyAboutField(profile.wechat, 'wechat')">
                {{ copiedAbout === 'wechat' ? (isEn ? 'WeChat Copied ✓' : '微信已复制 ✓') : `WeChat: ${profile.wechat}` }}
              </button>
              <div class="about-share-light">
                <AboutShareBar />
              </div>
            </div>
          </div>
        </div>

        <div class="about-hero-stats">
          <div v-for="h in profile.highlights" :key="h.label" class="about-stat-glass">
            <strong class="mono">{{ h.value }}</strong>
            <span>{{ h.label }}</span>
          </div>
        </div>
      </div>

      <!-- 底部多层半透明波浪衔接主体 -->
      <svg
        class="about-waves"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path class="wave-back" d="M0,44 C260,104 520,12 780,54 C1040,96 1260,20 1440,56 L1440,110 L0,110 Z" />
        <path class="wave-mid" d="M0,62 C300,18 580,102 880,58 C1140,22 1320,82 1440,52 L1440,110 L0,110 Z" />
        <path class="wave-front" d="M0,80 C340,40 660,106 980,68 C1190,44 1340,86 1440,68 L1440,110 L0,110 Z" />
      </svg>
    </section>

    <ResumeStudio v-model:open="resumeStudioOpen" />

    <!-- ========== 2. 主体内容容器（与首页 1220px 同宽对齐） ========== -->
    <div class="about-main">
      <!-- 个人简介与教育背景 Bento -->
      <section class="about-bento-top">
        <div class="glass-card summary-card">
          <div class="card-head-row">
            <h2><span class="heading-bar"></span>{{ isEn ? 'About Me' : '个人简介' }}</h2>
            <span class="edu-chip mono">{{ profile.education }}</span>
          </div>
          <ul class="summary-list">
            <li v-for="(line, i) in profile.summary" :key="i">{{ line }}</li>
          </ul>
        </div>
      </section>

      <!-- 横向研发里程碑时间轴（发光波浪主轴 + 拖拽/滚轮滚动 + 节点脉冲交互） -->
      <section class="milestone-band">
        <div class="milestone-head">
          <div>
            <span class="milestone-kicker mono">LIFE &amp; BUILD MILESTONES</span>
            <h2>{{ isEn ? 'Engineering Milestones' : '研发里程碑' }}</h2>
          </div>
          <div class="milestone-controls">
            <span class="milestone-hint mono">← {{ isEn ? 'Drag / Wheel / Scroll' : '拖拽 · 滚轮 · 点击节点探索' }} →</span>
            <button
              type="button"
              class="ms-arrow"
              :aria-label="isEn ? 'Scroll left' : '向左滑动'"
              @click="scrollMilestones(-1)"
            >‹</button>
            <button
              type="button"
              class="ms-arrow"
              :aria-label="isEn ? 'Scroll right' : '向右滑动'"
              @click="scrollMilestones(1)"
            >›</button>
          </div>
        </div>

        <div
          ref="msScrollRef"
          class="milestone-scroll"
          :class="{ dragging: isDraggingMs }"
          @pointerdown="onMsPointerDown"
          @pointermove="onMsPointerMove"
          @pointerup="onMsPointerUp"
          @pointerleave="onMsPointerUp"
          @wheel="onMsWheel"
        >
          <div class="milestone-track">
            <!-- 发光正弦波浪主轴 + 能量流光 -->
            <svg
              class="milestone-wave-svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="msWaveGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.2" />
                  <stop offset="22%" stop-color="#fbbf24" />
                  <stop offset="56%" stop-color="#38bdf8" />
                  <stop offset="86%" stop-color="#a78bfa" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.25" />
                </linearGradient>
                <linearGradient id="msPulseGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#fff" stop-opacity="0" />
                  <stop offset="50%" stop-color="#fde68a" stop-opacity="1" />
                  <stop offset="100%" stop-color="#fff" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path
                class="ms-wave-glow"
                d="M0,60 C120,10 240,110 360,60 C480,10 600,110 720,60 C840,10 960,110 1080,60 C1140,35 1175,45 1200,60"
              />
              <path
                class="ms-wave-base"
                d="M0,60 C120,10 240,110 360,60 C480,10 600,110 720,60 C840,10 960,110 1080,60 C1140,35 1175,45 1200,60"
              />
              <path
                class="ms-wave-flow"
                d="M0,60 C120,10 240,110 360,60 C480,10 600,110 720,60 C840,10 960,110 1080,60 C1140,35 1175,45 1200,60"
              />
            </svg>

            <article
              v-for="(m, idx) in milestones"
              :key="m.id"
              class="milestone-node"
              :class="{
                up: idx % 2 === 0,
                down: idx % 2 === 1,
                focused: activeMilestone === idx,
              }"
              @mouseenter="activeMilestone = idx"
              @click="focusMilestone(idx)"
            >
              <span class="milestone-year-wm mono" aria-hidden="true">{{ m.year }}</span>
              <span class="milestone-stem" aria-hidden="true"></span>
              <span class="milestone-dot" aria-hidden="true">
                <span class="dot-ripple"></span>
              </span>
              <div class="milestone-card">
                <span class="card-shine" aria-hidden="true"></span>
                <div class="milestone-card-top">
                  <span class="milestone-date mono">{{ m.period }}</span>
                  <span class="milestone-idx mono">0{{ idx + 1 }}</span>
                </div>
                <h3>{{ m.title }}</h3>
                <p>{{ m.desc }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- 底部极简进度圆点指示器 -->
        <div class="milestone-dots" role="tablist" :aria-label="isEn ? 'Milestones' : '里程碑节点'">
          <button
            v-for="(m, idx) in milestones"
            :key="m.id"
            type="button"
            class="ms-progress-dot"
            :class="{ active: activeMilestone === idx }"
            :title="`${m.period} · ${m.title}`"
            @click="focusMilestone(idx)"
          ></button>
        </div>
      </section>

      <!-- 技术栈互动区 -->
      <section class="glass-card stack-card">
        <div class="stack-head">
          <div>
            <h2><span class="heading-bar"></span>{{ isEn ? 'Tech Stack' : '学无止境 · 技术栈' }}</h2>
            <p class="muted stack-hint">{{ t('about.stackHint') }}</p>
          </div>
          <button type="button" class="filter-btn ghost" @click="clearSelection">
            {{ t('about.reset') }}
          </button>
        </div>

        <div class="filter-bar">
          <button
            v-for="(label, key) in categoryLabels"
            :key="key"
            type="button"
            class="filter-btn"
            :class="{ active: activeCategory === key }"
            @click="toggleCategory(key)"
          >
            {{ label }}
          </button>
        </div>

        <div class="tech-cloud-grid">
          <a
            v-for="tech in filteredTech"
            :key="tech.id"
            :href="tech.url"
            target="_blank"
            rel="noopener"
            class="tech-node-pill"
            :class="{
              active: selectedTech === tech.id,
              linked: linkedTechIds.has(tech.id) && selectedProject,
              dim: shouldDimTech(tech.id),
            }"
            :style="{ '--node-color': tech.color }"
            @click.prevent="selectTech(tech.id, $event)"
          >
            <span class="tech-dot"></span>
            <span class="tech-name">{{ tech.name }}</span>
            <span class="tech-cat mono">{{ categoryLabels[tech.category] }}</span>
          </a>
        </div>

        <p v-if="selectedTech" class="relation-hint mono">
          <span class="prompt">↳</span>
          {{ t('about.related', { tech: selectedTechName, count: linkedProjects.length }) }}
          <button type="button" class="inline-link" @click="clearHighlight">
            {{ t('about.clearFilter') }}
          </button>
        </p>
      </section>

      <!-- 精选代表作（贴合首页的斜切/大图杂志交替卡） -->
      <section class="projects-wrap">
        <div class="section-head-bar">
          <div>
            <h2><span class="heading-bar"></span>{{ isEn ? 'Featured Builds' : '近期重磅项目 · 精选代表作' }}</h2>
            <p class="muted section-sub">{{ t('about.projectsHint') }}</p>
          </div>
          <span class="count-pill mono">{{ projects.length }} {{ isEn ? 'Projects' : '项工程' }}</span>
        </div>

        <div class="featured-stack">
          <article
            v-for="(project, idx) in featuredProjects"
            :key="project.id"
            class="feat-proj-card"
            :class="{
              reverse: idx % 2 === 1,
              active: selectedProject === project.id,
              linked: linkedProjectIds.has(project.id) && selectedTech,
              dim: shouldDimProject(project.id),
            }"
            @click="selectProject(project.id)"
          >
            <div
              class="feat-media"
              @click.stop="project.showcase ? openShowcase(project.id) : null"
            >
              <img
                v-if="project.showcase?.gallery?.length"
                :src="project.showcase.gallery[0].src"
                :alt="project.name"
                class="feat-img"
                loading="lazy"
              />
              <div class="feat-media-scrim" aria-hidden="true"></div>
              <span class="feat-period mono">{{ project.period }}</span>
              <span v-if="project.showcase?.gallery?.length" class="feat-count-badge mono">
                {{ t('about.showcaseCount', { count: project.showcase.gallery.length }) }} ↗
              </span>
            </div>

            <div class="feat-body">
              <div class="feat-top">
                <span class="feat-flag mono">{{ isEn ? 'FEATURED' : '精选' }} 0{{ idx + 1 }}</span>
                <h3>{{ project.name }}</h3>
                <p class="feat-summary">{{ project.summary }}</p>
              </div>

              <div v-if="project.showcase?.metrics?.length" class="feat-metrics">
                <span v-for="(m, mi) in project.showcase.metrics" :key="mi" class="feat-metric">
                  <strong class="mono">{{ m.value }}</strong>
                  <small>{{ m.label }}</small>
                </span>
              </div>

              <ul class="feat-bullets">
                <li v-for="(b, i) in project.bullets" :key="i">{{ b }}</li>
              </ul>

              <div class="project-tech">
                <button
                  v-for="tid in project.tech"
                  :key="tid"
                  type="button"
                  class="mini-tech"
                  :style="{ '--node-color': techById[tid]?.color }"
                  @click.stop="selectTech(tid)"
                >
                  {{ techById[tid]?.name || tid }}
                </button>
              </div>

              <div class="project-links">
                <button
                  v-if="project.showcase"
                  type="button"
                  class="showcase-link-btn primary"
                  @click.stop="openShowcase(project.id)"
                >
                  {{ t('about.showcaseOpen') }}
                </button>
                <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" @click.stop>{{ t('about.visit') }}</a>
                <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener" @click.stop>{{ t('about.source') }}</a>
                <a v-if="project.download" :href="project.download" target="_blank" rel="noopener" @click.stop>{{ t('about.download') }}</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 全部其他项目网格 -->
      <section class="projects-wrap">
        <div class="section-head-bar">
          <h2><span class="heading-bar"></span>{{ isEn ? 'More Projects & Experience' : '更多项目与工程实践' }}</h2>
          <span class="count-pill mono">{{ otherProjects.length }}</span>
        </div>

        <div class="project-grid">
          <article
            v-for="project in otherProjects"
            :key="project.id"
            class="project-card glass-card"
            :class="{
              active: selectedProject === project.id,
              linked: linkedProjectIds.has(project.id) && selectedTech,
              dim: shouldDimProject(project.id),
            }"
            @click="selectProject(project.id)"
          >
            <header class="project-head">
              <h3>{{ project.name }}</h3>
              <span class="period mono">{{ project.period }}</span>
            </header>
            <p class="project-summary">{{ project.summary }}</p>

            <button
              v-if="project.showcase?.gallery?.length"
              type="button"
              class="project-preview-trigger"
              @click.stop="openShowcase(project.id)"
            >
              <img
                :src="project.showcase.gallery[0].src"
                :alt="project.showcase.gallery[0].title || project.name"
                class="project-preview-thumb"
                :class="{ portrait: project.showcase.portrait }"
                loading="lazy"
              />
              <div class="project-preview-meta">
                <span class="preview-badge mono">
                  {{ t('about.showcaseCount', { count: project.showcase.gallery.length }) }}
                </span>
                <span class="preview-title">
                  {{ project.showcase.gallery[0].title || t('about.showcaseCardHint') }}
                </span>
                <span class="preview-hint">{{ t('about.showcaseCardHint') }} ↗</span>
              </div>
            </button>

            <ul class="project-bullets">
              <li v-for="(b, i) in project.bullets" :key="i">{{ b }}</li>
            </ul>

            <div class="project-tech">
              <button
                v-for="tid in project.tech"
                :key="tid"
                type="button"
                class="mini-tech"
                :style="{ '--node-color': techById[tid]?.color }"
                @click.stop="selectTech(tid)"
              >
                {{ techById[tid]?.name || tid }}
              </button>
            </div>

            <div
              v-if="project.showcase || project.url || project.repo || project.download || project.plugin"
              class="project-links"
            >
              <button
                v-if="project.showcase"
                type="button"
                class="showcase-link-btn"
                @click.stop="openShowcase(project.id)"
              >{{ t('about.showcaseOpen') }}</button>
              <a v-if="project.plugin" :href="project.plugin" target="_blank" rel="noopener" @click.stop>{{ t('about.plugin') }}</a>
              <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" @click.stop>{{ t('about.visit') }}</a>
              <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener" @click.stop>{{ t('about.source') }}</a>
              <a v-if="project.download" :href="project.download" target="_blank" rel="noopener" @click.stop>{{ t('about.download') }}</a>
            </div>
          </article>
        </div>
      </section>
    </div>

    <ProjectShowcaseModal
      :project="activeShowcaseProject"
      :tech-by-id="techById"
      @close="closeShowcase"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import {
  DEFAULT_DAY_WALLPAPER,
  DEFAULT_NIGHT_WALLPAPER,
  useSitePrefs,
} from '../composables/useSitePrefs.js'
import { useTheme } from '../composables/useTheme.js'
import AboutShareBar from '../components/AboutShareBar.vue'
import ProjectShowcaseModal from '../components/ProjectShowcaseModal.vue'
import ResumeStudio from '../components/resume/ResumeStudio.vue'

const {
  t,
  isEn,
  profile,
  projects,
  categoryLabels,
  techStack,
  projectsForTech,
  techForProject,
} = useLocale()

const { isDark } = useTheme()
const { wallpaperMode, customWallpaperUrl } = useSitePrefs()
const usePhotoWallpaper = computed(() => wallpaperMode.value === 'photo')
const isDayPhoto = computed(
  () => usePhotoWallpaper.value && !isDark.value && !customWallpaperUrl.value,
)
const activeWallpaperSrc = computed(() => {
  if (customWallpaperUrl.value) return customWallpaperUrl.value
  return isDark.value ? DEFAULT_NIGHT_WALLPAPER : DEFAULT_DAY_WALLPAPER
})

const milestones = computed(() =>
  isEn.value
    ? [
        { id: '2022', year: '2022', period: '2022', title: 'Gov OA & Blockchain Viz', desc: 'Started building Vue 2 dynamic routing, PDF.js chunked previews & ECharts walls.' },
        { id: '2023', year: '2023', period: '2023 — 2025', title: 'Grid Smart Ops Platform', desc: 'Shipped multi-screen PC / H5 / GIS ops suites with 2K–8K adaptive ECharts.' },
        { id: '2026a', year: '2026', period: '2026 Q1–Q2', title: 'Enterprise & Open Source', desc: 'Delivered Device Lifecycle, Revenue 3.0 & published MIT uni-app PDF signing plugin.' },
        { id: '2026b', year: '2026', period: '2026.09', title: 'Davflare & InkShelf Dual', desc: 'Launched zero-server Cloudflare R2 drive, Flutter & native SwiftUI novel readers.' },
        { id: '2026c', year: '2026', period: '2026.12', title: '3D Twin · GBS v1 · MTS', desc: 'Shipped full-stack Plant Station 3D, Rust Git Branch Studio v1.0.0 & MTS test platform.' },
      ]
    : [
        { id: '2022', year: '2022', period: '2022', title: '政务 OA 与区块链可视化', desc: '沉淀 Vuex 动态路由权限、PDF.js 大文件分片预览与 ECharts 看板封装。' },
        { id: '2023', year: '2023', period: '2023 — 2025', title: '网格化智慧运营平台', desc: '落地大屏 / PC / H5 三端协同与 GIS 打点定位，沉淀 2K–8K 适配组件。' },
        { id: '2026a', year: '2026', period: '2026 Q1–Q2', title: '企业核心系统与开源插件', desc: '并行交付设备生命周期、营收管理与三端网签，开源上架 DCloud uni-app 签署插件。' },
        { id: '2026b', year: '2026', period: '2026.09', title: 'Davflare 与墨架双端', desc: '打造零服务器 Cloudflare R2 网盘、Flutter 跨端及原生 SwiftUI 小说阅读器。' },
        { id: '2026c', year: '2026', period: '2026.12', title: '3D 全栈 · GBS v1 · MTS', desc: '完成 Plant Station 3D 全栈数字孪生、Rust 多仓治理 GBS v1.0.0 与 MTS 通讯测试平台。' },
      ],
)

const FEATURED_IDS = new Set([
  'plant-station-3d-studio',
  'git-branch-studio',
  'mts-test-platform',
])

const featuredProjects = computed(() =>
  projects.value.filter((p) => FEATURED_IDS.has(p.id)),
)
const otherProjects = computed(() =>
  projects.value.filter((p) => !FEATURED_IDS.has(p.id)),
)

const resumeStudioOpen = ref(false)
const activeShowcaseId = ref('')
const copiedAbout = ref('')
let copyAboutTimer = null

function onAboutAvatarError(e) {
  const img = e?.target
  if (!img || img.dataset.fallbackDone) return
  img.dataset.fallbackDone = '1'
  img.src = '/logo-mark.svg'
}

async function copyAboutField(val, key) {
  if (!val) return
  try {
    await navigator.clipboard.writeText(val)
    copiedAbout.value = key
    if (copyAboutTimer) clearTimeout(copyAboutTimer)
    copyAboutTimer = setTimeout(() => { copiedAbout.value = '' }, 1800)
  } catch {
    /* ignore */
  }
}
const selectedTech = ref('')
const selectedProject = ref('')
const activeCategory = ref('')

/* 里程碑横向拖拽 / 滚轮 / 箭头聚焦 */
const msScrollRef = ref(null)
const activeMilestone = ref(4) // 默认高亮最新的 2026.12 三大代表作
const isDraggingMs = ref(false)
let dragStartX = 0
let dragStartLeft = 0

function scrollMilestones(dir) {
  const el = msScrollRef.value
  if (!el) return
  el.scrollBy({ left: dir * 290, behavior: 'smooth' })
}

function focusMilestone(idx) {
  activeMilestone.value = idx
  const el = msScrollRef.value
  if (!el) return
  const nodes = el.querySelectorAll('.milestone-node')
  const node = nodes[idx]
  if (!node) return
  const targetLeft = node.offsetLeft - (el.clientWidth - node.clientWidth) / 2
  el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
}

function onMsPointerDown(e) {
  const el = msScrollRef.value
  if (!el || e.button !== 0) return
  isDraggingMs.value = true
  dragStartX = e.clientX
  dragStartLeft = el.scrollLeft
}

function onMsPointerMove(e) {
  if (!isDraggingMs.value) return
  const el = msScrollRef.value
  if (!el) return
  const dx = e.clientX - dragStartX
  if (Math.abs(dx) > 3) {
    el.scrollLeft = dragStartLeft - dx
  }
}

function onMsPointerUp() {
  isDraggingMs.value = false
}

function onMsWheel(e) {
  const el = msScrollRef.value
  if (!el) return
  if (el.scrollWidth <= el.clientWidth + 2) return
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    const atStart = el.scrollLeft <= 0 && e.deltaY < 0
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 && e.deltaY > 0
    if (!atStart && !atEnd) {
      e.preventDefault()
      el.scrollLeft += e.deltaY * 1.15
    }
  }
}

const activeShowcaseProject = computed(() => {
  if (!activeShowcaseId.value) return null
  const found = projects.value.find((p) => p.id === activeShowcaseId.value)
  return found?.showcase ? found : null
})

function openShowcase(id) {
  activeShowcaseId.value = id
}

function closeShowcase() {
  activeShowcaseId.value = ''
}

const techById = computed(() =>
  Object.fromEntries(techStack.value.map((item) => [item.id, item])),
)

const filteredTech = computed(() => {
  if (!activeCategory.value) return techStack.value
  return techStack.value.filter((item) => item.category === activeCategory.value)
})

const linkedProjects = computed(() =>
  selectedTech.value ? projectsForTech(selectedTech.value) : [],
)

const linkedProjectIds = computed(() => new Set(linkedProjects.value.map((p) => p.id)))

const linkedTechIds = computed(() => {
  if (!selectedProject.value) return new Set()
  return new Set(techForProject(selectedProject.value).map((item) => item.id))
})

const selectedTechName = computed(
  () => techById.value[selectedTech.value]?.name || selectedTech.value,
)

function selectTech(id, event) {
  if (event?.metaKey || event?.ctrlKey) {
    window.open(techById.value[id]?.url, '_blank', 'noopener')
    return
  }
  selectedProject.value = ''
  selectedTech.value = selectedTech.value === id ? '' : id
}

function selectProject(id) {
  selectedTech.value = ''
  selectedProject.value = selectedProject.value === id ? '' : id
}

function toggleCategory(key) {
  activeCategory.value = activeCategory.value === key ? '' : key
}

function clearSelection() {
  selectedTech.value = ''
  selectedProject.value = ''
  activeCategory.value = ''
}

function clearHighlight() {
  selectedTech.value = ''
  selectedProject.value = ''
}

function onDocumentClick(event) {
  if (!selectedTech.value && !selectedProject.value) return
  const el = event.target
  if (!(el instanceof Element)) return
  if (
    el.closest('.project-card') ||
    el.closest('.feat-proj-card') ||
    el.closest('.tech-node-pill') ||
    el.closest('.filter-btn') ||
    el.closest('.inline-link') ||
    el.closest('.mini-tech') ||
    el.closest('.lang-toggle') ||
    el.closest('.theme-toggle') ||
    el.closest('.about-share') ||
    el.closest('.long-mask') ||
    el.closest('.hero-btn') ||
    el.closest('.studio-root') ||
    el.closest('.showcase-mask') ||
    el.closest('.project-preview-trigger') ||
    el.closest('.showcase-link-btn') ||
    el.closest('.float-settings-root')
  ) {
    return
  }
  clearHighlight()
}

function shouldDimTech(techId) {
  if (selectedProject.value) return !linkedTechIds.value.has(techId)
  if (selectedTech.value) return techId !== selectedTech.value
  return false
}

function shouldDimProject(projectId) {
  if (selectedTech.value) return !linkedProjectIds.value.has(projectId)
  if (selectedProject.value) return projectId !== selectedProject.value
  return false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
})
</script>

<style scoped>
.about-cosmos-page {
  width: 100%;
}

/* ---------- 1. 全宽深空波浪 Hero ---------- */
.about-hero-banner {
  position: relative;
  width: 100%;
  min-height: clamp(360px, 50vh, 460px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5.5rem 1.25rem 4.6rem;
  z-index: 10;
}

.about-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: radial-gradient(ellipse 80% 70% at 30% 25%, #0e244d 0%, #060d1f 62%, #02050c 100%);
}

html[data-accent='teal'] .about-hero-bg {
  background: radial-gradient(ellipse 80% 70% at 30% 25%, #0a3438 0%, #06141d 62%, #02070a 100%);
}

html[data-accent='violet'] .about-hero-bg {
  background: radial-gradient(ellipse 80% 70% at 30% 25%, #25134e 0%, #0b0b22 62%, #03040c 100%);
}

.about-hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 62%;
  pointer-events: none;
}

.about-hero-banner.is-day-hero .about-hero-photo {
  object-position: center 78%;
}

.about-hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(2, 6, 23, 0.56) 0%, rgba(2, 6, 23, 0.42) 48%, rgba(2, 6, 23, 0.8) 100%);
  pointer-events: none;
}

/* 浅色晴空雪山 Hero 高对比适配 */
.about-hero-banner.is-day-hero .about-hero-scrim {
  background:
    linear-gradient(180deg, rgba(224, 242, 254, 0.28) 0%, rgba(255, 255, 255, 0.14) 52%, rgba(246, 248, 253, 0.56) 100%);
}

.about-hero-banner.is-day-hero .about-id-card {
  color: #0f172a;
}

.about-hero-banner.is-day-hero .about-id-text h1 {
  color: #0f172a;
  text-shadow: 0 2px 14px rgba(255, 255, 255, 0.85);
}

.about-hero-banner.is-day-hero .about-eyebrow {
  color: var(--accent);
  background: rgba(255, 255, 255, 0.72);
  border-color: var(--accent-ring);
}

.about-hero-banner.is-day-hero .about-role {
  color: #1e293b;
}

.about-hero-banner.is-day-hero .about-tagline {
  color: #334155;
}

.about-hero-banner.is-day-hero .hero-btn:not(.primary) {
  color: #0f172a;
  background: rgba(255, 255, 255, 0.76);
  border-color: rgba(15, 23, 42, 0.14);
}

.about-hero-banner.is-day-hero .about-avatar-ring {
  background: rgba(255, 255, 255, 0.85);
  border-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14);
}

.about-hero-banner.is-day-hero .about-stat-glass {
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba(15, 23, 42, 0.1);
  color: #0f172a;
}

.about-hero-banner.is-day-hero .about-stat-glass strong {
  color: var(--accent);
}

.about-hero-banner.is-day-hero .about-stat-glass span {
  color: #475569;
}

.about-hero-banner.is-day-hero .about-share-light :deep(button),
.about-hero-banner.is-day-hero .about-share-light :deep(.share-btn) {
  background: rgba(255, 255, 255, 0.76);
  border-color: rgba(15, 23, 42, 0.14);
  color: #0f172a;
}

.about-hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(72px);
  pointer-events: none;
  opacity: 0.2;
}

.about-hero-glow.a { width: 380px; height: 380px; top: -100px; left: 8%; background: var(--accent); }
.about-hero-glow.b { width: 340px; height: 340px; bottom: -80px; right: 10%; background: var(--accent-2); }

.about-hero-inner {
  position: relative;
  z-index: 3;
  width: min(1220px, 100%);
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.85fr);
  gap: 2rem;
  align-items: center;
}

.about-id-card {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  color: #f8fafc;
}

.about-avatar-ring {
  width: 104px;
  height: 104px;
  flex-shrink: 0;
  border-radius: 28px;
  padding: 6px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.4);
}

.about-avatar {
  width: 100%;
  height: 100%;
  border-radius: 22px;
  object-fit: cover;
  display: block;
}

.about-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  color: #7dd3fc;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.22rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 0.65rem;
}

.about-id-text h1 {
  margin: 0;
  font-size: clamp(2.1rem, 4.4vw, 3.1rem);
  font-weight: 850;
  color: #ffffff;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
}

.about-role {
  margin: 0.35rem 0 0;
  font-size: 0.98rem;
  font-weight: 600;
  color: rgba(226, 232, 240, 0.92);
}

.about-tagline {
  margin: 0.65rem 0 0;
  font-size: 0.94rem;
  line-height: 1.65;
  color: rgba(203, 213, 225, 0.88);
  max-width: 40rem;
}

.about-hero-actions {
  margin-top: 1.15rem;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.42rem 0.92rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.26);
  background: rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  font-size: 0.83rem;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(8px);
  transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.hero-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.45);
  transform: translateY(-1px);
}

.hero-btn.primary {
  background: var(--accent-grad);
  border-color: transparent;
  box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.45);
}

.about-share-light :deep(button),
.about-share-light :deep(.share-btn) {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.28);
  color: #f8fafc;
}

.about-hero-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.about-stat-glass {
  padding: 0.95rem 1.05rem;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(12px);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.about-stat-glass strong {
  font-size: 1.02rem;
  color: #7dd3fc;
}

.about-stat-glass span {
  font-size: 0.76rem;
  color: rgba(203, 213, 225, 0.85);
}

.about-waves {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  width: 100%;
  height: clamp(46px, 6.5vw, 88px);
  z-index: 4;
  pointer-events: none;
}

.wave-back { fill: color-mix(in srgb, var(--body-base-1) 36%, transparent); }
.wave-mid { fill: color-mix(in srgb, var(--body-base-1) 66%, transparent); }
.wave-front { fill: var(--body-base-1); }

/* ---------- 2. 主体容器 ---------- */
.about-main {
  position: relative;
  z-index: 5;
  width: min(1220px, calc(100% - 2rem));
  margin: -0.6rem auto 0;
  display: grid;
  gap: 1.5rem;
}

.glass-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px);
  padding: 1.45rem 1.6rem;
}

.card-head-row,
.stack-head,
.section-head-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.about-main h2 {
  margin: 0;
  font-size: 1.28rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.heading-bar {
  display: inline-block;
  width: 5px;
  height: 1.1em;
  border-radius: 999px;
  background: var(--accent-grad);
}

.edu-chip,
.count-pill {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid var(--accent-ring);
  padding: 0.24rem 0.72rem;
  border-radius: 999px;
}

.summary-list {
  margin: 0;
  padding-left: 1.15rem;
  color: var(--prose-ink);
  display: grid;
  gap: 0.45rem;
  line-height: 1.7;
}

.stack-hint,
.section-sub {
  margin: 0.28rem 0 0;
  font-size: 0.85rem;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
  margin-bottom: 1rem;
}

.filter-btn {
  border: 1px solid var(--line-strong);
  background: var(--chip-bg);
  border-radius: 999px;
  padding: 0.3rem 0.78rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
  transition: border-color 0.18s ease, color 0.18s ease, background 0.18s ease;
}

.filter-btn.active,
.filter-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.tech-cloud-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-node-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.78rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--node-bg);
  text-decoration: none;
  color: var(--ink);
  font-size: 0.84rem;
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
}

.tech-node-pill:hover {
  transform: translateY(-2px);
  border-color: var(--node-color, var(--accent));
  color: var(--ink);
}

.tech-node-pill.active,
.tech-node-pill.linked {
  border-color: var(--node-color, var(--accent));
  background: color-mix(in srgb, var(--node-color, var(--accent)) 12%, var(--mini-mix));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--node-color, var(--accent)) 24%, transparent);
}

.tech-node-pill.dim,
.feat-proj-card.dim,
.project-card.dim {
  opacity: 0.35;
}

.tech-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--node-color, var(--accent));
  flex-shrink: 0;
}

.tech-name {
  font-weight: 600;
}

.tech-cat {
  font-size: 0.66rem;
  color: var(--muted);
}

.relation-hint {
  margin: 0.95rem 0 0;
  font-size: 0.84rem;
  color: var(--muted);
}

.prompt {
  color: var(--accent);
}

.inline-link {
  border: none;
  background: none;
  color: var(--accent);
  text-decoration: underline;
  padding: 0;
  margin-left: 0.35rem;
}

/* ---------- 横向研发里程碑时间轴（深色波浪流光 + 暗色定制滚动条） ---------- */
.milestone-band {
  position: relative;
  border-radius: 24px;
  padding: 1.75rem 1.8rem 1.25rem;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background:
    radial-gradient(ellipse 65% 80% at 15% 10%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%),
    radial-gradient(ellipse 55% 75% at 88% 90%, rgba(245, 158, 11, 0.16), transparent 60%),
    linear-gradient(135deg, #0b1220 0%, #0f172a 58%, #111d35 100%);
  color: #f8fafc;
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.milestone-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.1rem;
}

.milestone-kicker {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #fbbf24;
  margin-bottom: 0.25rem;
}

.milestone-head h2 {
  margin: 0;
  color: #ffffff;
}

.milestone-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.milestone-hint {
  font-size: 0.75rem;
  color: rgba(226, 232, 240, 0.7);
  margin-right: 0.25rem;
}

.ms-arrow {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(15, 23, 42, 0.72);
  color: #f1f5f9;
  font-size: 1.15rem;
  line-height: 1;
  display: grid;
  place-items: center;
  padding: 0;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.18s ease;
}

.ms-arrow:hover {
  border-color: #fbbf24;
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.12);
  transform: scale(1.06);
}

/* 兼容 Firefox + Chromium/Edge/Safari 的暗色极细滚动条 */
.milestone-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.65rem 0.15rem 1.05rem;
  cursor: grab;
  user-select: none;
  scrollbar-width: thin;
  scrollbar-color: rgba(251, 191, 36, 0.45) rgba(15, 23, 42, 0.42);
}

.milestone-scroll.dragging {
  cursor: grabbing;
}

.milestone-scroll::-webkit-scrollbar {
  height: 6px;
}

.milestone-scroll::-webkit-scrollbar-track {
  background: rgba(15, 23, 42, 0.5);
  border-radius: 999px;
  margin: 0 8px;
}

.milestone-scroll::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, rgba(251, 191, 36, 0.55), rgba(56, 189, 248, 0.65));
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: background 0.2s ease;
}

.milestone-scroll::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(90deg, #fbbf24, #38bdf8);
}

.milestone-scroll::-webkit-scrollbar-corner {
  background: transparent;
}

.milestone-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, minmax(238px, 1fr));
  gap: 1.35rem;
  min-width: 1180px;
  padding: 0.6rem 0.4rem;
  align-items: center;
}

/* 发光正弦波浪 SVG + 流光动画 */
.milestone-wave-svg {
  position: absolute;
  left: -12px;
  right: -12px;
  top: 50%;
  width: calc(100% + 24px);
  height: 120px;
  transform: translateY(-50%);
  pointer-events: none;
  z-index: 1;
}

.ms-wave-glow {
  fill: none;
  stroke: url(#msWaveGrad);
  stroke-width: 10;
  opacity: 0.22;
  filter: blur(6px);
}

.ms-wave-base {
  fill: none;
  stroke: url(#msWaveGrad);
  stroke-width: 2.6;
  stroke-linecap: round;
}

.ms-wave-flow {
  fill: none;
  stroke: #fde68a;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 85 1120;
  animation: msWaveFlow 5.5s linear infinite;
  filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.85));
}

@keyframes msWaveFlow {
  from { stroke-dashoffset: 1205; }
  to { stroke-dashoffset: 0; }
}

.milestone-node {
  position: relative;
  height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  cursor: pointer;
}

/* 连接短柱（圆点 ↔ 卡片） */
.milestone-stem {
  position: absolute;
  left: 50%;
  width: 2px;
  height: 28px;
  transform: translateX(-50%) scaleY(0.75);
  background: linear-gradient(180deg, rgba(251, 191, 36, 0.9), rgba(251, 191, 36, 0.12));
  opacity: 0.45;
  z-index: 2;
  transition: opacity 0.24s ease, transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.milestone-node.up .milestone-stem {
  bottom: calc(50% + 7px);
  transform-origin: bottom center;
  background: linear-gradient(0deg, rgba(251, 191, 36, 0.95), rgba(56, 189, 248, 0.2));
}

.milestone-node.down .milestone-stem {
  top: calc(50% + 7px);
  transform-origin: top center;
  background: linear-gradient(180deg, rgba(251, 191, 36, 0.95), rgba(56, 189, 248, 0.2));
}

.milestone-node:hover .milestone-stem,
.milestone-node.focused .milestone-stem {
  opacity: 1;
  transform: translateX(-50%) scaleY(1.18);
}

/* 脉冲圆点 */
.milestone-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 15px;
  height: 15px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #fbbf24;
  border: 3px solid #0f172a;
  box-shadow: 0 0 0 5px rgba(251, 191, 36, 0.24), 0 0 18px rgba(251, 191, 36, 0.72);
  z-index: 4;
  transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.24s ease, box-shadow 0.24s ease;
}

.dot-ripple {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(251, 191, 36, 0.65);
  opacity: 0;
  pointer-events: none;
}

.milestone-node:hover .milestone-dot,
.milestone-node.focused .milestone-dot {
  transform: translate(-50%, -50%) scale(1.28);
  background: #fde047;
  box-shadow: 0 0 0 7px rgba(251, 191, 36, 0.3), 0 0 26px rgba(253, 224, 71, 0.9);
}

.milestone-node:hover .dot-ripple,
.milestone-node.focused .dot-ripple {
  animation: msRipple 1.6s ease-out infinite;
}

@keyframes msRipple {
  0% { transform: scale(0.9); opacity: 0.9; }
  100% { transform: scale(2.4); opacity: 0; }
}

/* 年份大水印互动浮起 */
.milestone-year-wm {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3.2rem;
  font-weight: 900;
  letter-spacing: -0.04em;
  color: rgba(255, 255, 255, 0.055);
  pointer-events: none;
  z-index: 1;
  transition: color 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.milestone-node.up .milestone-year-wm { bottom: 20px; }
.milestone-node.down .milestone-year-wm { top: 20px; }

.milestone-node:hover .milestone-year-wm,
.milestone-node.focused .milestone-year-wm {
  color: rgba(251, 191, 36, 0.22);
  transform: translateX(-50%) scale(1.08) translateY(-3px);
}

/* 卡片光泽扫过 & 弹性浮起 */
.milestone-card {
  position: relative;
  z-index: 3;
  overflow: hidden;
  padding: 0.95rem 1.05rem;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.22);
  backdrop-filter: blur(12px);
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 0.24s ease,
    box-shadow 0.26s ease,
    background 0.24s ease;
}

.card-shine {
  position: absolute;
  top: 0;
  left: -120%;
  width: 65%;
  height: 100%;
  background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.12) 50%, transparent 100%);
  transform: skewX(-18deg);
  pointer-events: none;
}

.milestone-node.up .milestone-card { margin-bottom: auto; }
.milestone-node.down .milestone-card { margin-top: auto; }

.milestone-node:hover .milestone-card,
.milestone-node.focused .milestone-card {
  background: rgba(22, 33, 56, 0.92);
  border-color: rgba(251, 191, 36, 0.72);
  box-shadow: 0 18px 36px -12px rgba(0, 0, 0, 0.58), 0 0 24px -6px rgba(251, 191, 36, 0.28);
}

.milestone-node.up:hover .milestone-card,
.milestone-node.up.focused .milestone-card {
  transform: translateY(-7px) scale(1.025);
}

.milestone-node.down:hover .milestone-card,
.milestone-node.down.focused .milestone-card {
  transform: translateY(7px) scale(1.025);
}

.milestone-node:hover .card-shine,
.milestone-node.focused .card-shine {
  animation: msCardShine 0.85s ease forwards;
}

@keyframes msCardShine {
  from { left: -120%; }
  to { left: 165%; }
}

.milestone-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.28rem;
}

.milestone-date {
  font-size: 0.72rem;
  font-weight: 700;
  color: #fbbf24;
}

.milestone-idx {
  font-size: 0.68rem;
  font-weight: 700;
  color: rgba(148, 163, 184, 0.55);
  transition: color 0.22s ease;
}

.milestone-node:hover .milestone-idx,
.milestone-node.focused .milestone-idx {
  color: #38bdf8;
}

.milestone-card h3 {
  margin: 0 0 0.28rem;
  font-size: 0.98rem;
  font-weight: 750;
  color: #ffffff;
}

.milestone-card p {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.54;
  color: rgba(203, 213, 225, 0.86);
}

/* 底部进度圆点 */
.milestone-dots {
  display: flex;
  justify-content: center;
  gap: 0.45rem;
  margin-top: 0.55rem;
}

.ms-progress-dot {
  width: 14px;
  height: 5px;
  border-radius: 999px;
  border: none;
  padding: 0;
  background: rgba(148, 163, 184, 0.3);
  transition: width 0.26s ease, background 0.24s ease;
}

.ms-progress-dot.active {
  width: 34px;
  background: linear-gradient(90deg, #fbbf24, #38bdf8);
}

.ms-progress-dot:hover:not(.active) {
  background: rgba(251, 191, 36, 0.6);
}

/* ---------- 精选代表作（杂志大片交替卡） ---------- */
.featured-stack {
  display: grid;
  gap: 1.25rem;
}

.feat-proj-card {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1.2fr);
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: transform 0.26s ease, box-shadow 0.26s ease, border-color 0.26s ease, opacity 0.2s ease;
}

.feat-proj-card.reverse {
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.02fr);
}

.feat-proj-card.reverse .feat-media {
  order: 2;
}

.feat-proj-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-ring);
  box-shadow: var(--shadow-hover);
}

.feat-proj-card.active,
.feat-proj-card.linked,
.project-card.active,
.project-card.linked {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-ring), var(--shadow-lg);
}

.feat-media {
  position: relative;
  min-height: 300px;
  background: #0b1220;
  overflow: hidden;
  cursor: pointer;
}

.feat-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.feat-proj-card:hover .feat-img {
  transform: scale(1.045);
}

.feat-media-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.5) 100%);
  pointer-events: none;
}

.feat-period {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #fff;
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.feat-count-badge {
  position: absolute;
  right: 0.9rem;
  bottom: 0.9rem;
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 650;
  color: #fff;
  background: var(--accent-grad);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.feat-body {
  padding: 1.45rem 1.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.78rem;
  min-width: 0;
}

.feat-flag {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 0.16rem 0.58rem;
  border-radius: 999px;
  margin-bottom: 0.35rem;
}

.feat-body h3 {
  margin: 0;
  font-size: 1.24rem;
  font-weight: 800;
  line-height: 1.35;
}

.feat-summary {
  margin: 0.35rem 0 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--prose-ink);
}

.feat-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
  gap: 0.45rem;
}

.feat-metric {
  padding: 0.45rem 0.6rem;
  border-radius: 10px;
  background: var(--stat-bg);
  border: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
}

.feat-metric strong {
  font-size: 0.88rem;
  color: var(--accent);
}

.feat-metric small {
  font-size: 0.68rem;
  color: var(--muted);
}

.feat-bullets {
  margin: 0;
  padding-left: 1.05rem;
  font-size: 0.83rem;
  line-height: 1.58;
  color: var(--muted);
  display: grid;
  gap: 0.22rem;
}

/* ---------- 其他项目网格 ---------- */
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(335px, 1fr));
  gap: 1.1rem;
}

.project-card {
  padding: 1.25rem 1.3rem;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.22s ease, opacity 0.2s ease;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-ring);
  box-shadow: var(--shadow-hover);
}

.project-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.65rem;
  margin-bottom: 0.35rem;
}

.project-head h3 {
  margin: 0;
  font-size: 1.06rem;
  font-weight: 750;
}

.period {
  font-size: 0.72rem;
  color: var(--muted);
  white-space: nowrap;
}

.project-summary {
  margin: 0 0 0.65rem;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--prose-ink);
}

.project-preview-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.45rem;
  margin: 0 0 0.75rem;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--stat-bg);
  color: inherit;
  text-align: left;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.project-preview-trigger:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.project-preview-thumb {
  width: 96px;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
  background: #0b1220;
  border: 1px solid var(--line);
}

.project-preview-thumb.portrait { object-fit: contain; }

.project-preview-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.preview-badge { font-size: 0.68rem; color: var(--accent); font-weight: 700; }
.preview-title { font-size: 0.82rem; font-weight: 600; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.preview-hint { font-size: 0.72rem; color: var(--muted); }

.project-bullets {
  margin: 0 0 0.85rem;
  padding-left: 1rem;
  font-size: 0.83rem;
  color: var(--muted);
  display: grid;
  gap: 0.22rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.34rem;
  margin-bottom: 0.7rem;
}

.mini-tech {
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--node-color, #64748b) 10%, var(--mini-mix));
  border-left: 3px solid var(--node-color, var(--accent));
  border-radius: 6px;
  padding: 0.14rem 0.45rem;
  font-size: 0.71rem;
  color: var(--ink);
}

.project-links {
  margin-top: auto;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: 0.84rem;
}

.project-links a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
}

.showcase-link-btn {
  border: 1px solid var(--accent-ring);
  background: var(--accent-soft);
  color: var(--accent);
  border-radius: 999px;
  padding: 0.26rem 0.82rem;
  font-size: 0.78rem;
  font-weight: 650;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
}

.showcase-link-btn:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.showcase-link-btn.primary {
  background: var(--accent-grad);
  border-color: transparent;
  color: #fff;
}

@media (max-width: 980px) {
  .about-hero-inner {
    grid-template-columns: 1fr;
  }
  .about-hero-stats {
    grid-template-columns: repeat(4, 1fr);
  }
  .feat-proj-card,
  .feat-proj-card.reverse {
    grid-template-columns: 1fr;
  }
  .feat-proj-card.reverse .feat-media {
    order: 0;
  }
  .feat-media {
    min-height: 220px;
  }
}

@media (max-width: 760px) {
  .about-hero-banner {
    padding: 4.5rem 1rem 3.5rem;
    min-height: auto;
  }
  .about-id-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
  }
  .about-hero-actions {
    justify-content: center;
  }
  .about-hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  .about-main {
    width: min(100% - 1.1rem, 920px);
  }
  .glass-card {
    padding: 1.15rem;
  }
  .project-grid {
    grid-template-columns: 1fr;
  }
}
</style>
