<template>
  <section id="works" ref="sectionRef" class="works-showcase" :class="{ revealed }">
    <!-- 顶部标题 + 分类筛选 + 查看全部 -->
    <div class="works-head">
      <div class="works-title-block">
        <span class="works-kicker mono">FEATURED WORKS</span>
        <h2>{{ t('works.title') }}</h2>
        <p class="works-sub">{{ t('works.subtitle') }}</p>
      </div>

      <div class="works-head-right">
        <div class="works-filters" role="tablist" :aria-label="t('works.title')">
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            role="tab"
            class="works-filter-pill"
            :class="{ active: activeCat === cat.id }"
            :aria-selected="activeCat === cat.id"
            @click="activeCat = cat.id"
          >
            {{ cat.label }}
          </button>
        </div>
        <RouterLink to="/about" class="works-all-link">
          {{ t('works.viewAll', { count: projects.length }) }}
          <span aria-hidden="true">›</span>
        </RouterLink>
      </div>
    </div>

    <!-- 精选 6 作品 Bento 展厅（全部态：左 1 大 + 右 2 中 + 下 3 小） -->
    <TransitionGroup
      name="works-pop"
      tag="div"
      class="works-bento"
      :class="{ 'is-filtered': activeCat !== 'all' }"
    >
      <article
        v-for="(item, idx) in visibleWorks"
        :key="item.id"
        class="work-card"
        :class="[
          item.layoutClass,
          { 'is-portrait': item.project.showcase?.portrait },
        ]"
        :style="{ '--stagger': `${idx * 70}ms`, '--w-accent': item.accentColor }"
        @pointermove="onCardMove($event)"
        @pointerleave="onCardLeave($event)"
        @click="activeShowcaseId = item.id"
      >
        <!-- 跟随光标聚光灯高光层 -->
        <span class="work-spotlight" aria-hidden="true"></span>
        <span class="work-border-glow" aria-hidden="true"></span>

        <!-- 封面图像层 -->
        <div class="work-media">
          <img
            :src="item.cover"
            :alt="item.project.name"
            class="work-img"
            :class="{ contain: item.project.showcase?.portrait }"
            loading="lazy"
          />
          <div class="work-scrim" aria-hidden="true"></div>
          <span class="work-cat-badge mono">{{ item.badge }}</span>
          <span class="work-period mono">{{ item.project.period }}</span>
        </div>

        <!-- 内容层 -->
        <div class="work-body">
          <div class="work-title-wrap">
            <h3>{{ item.shortTitle }}</h3>
            <p class="work-tagline">{{ item.shortDesc }}</p>
          </div>

          <div v-if="item.metrics?.length" class="work-metrics">
            <span v-for="m in item.metrics" :key="m.label" class="work-metric-chip mono">
              <strong>{{ m.value }}</strong>
              <small>{{ m.label }}</small>
            </span>
          </div>

          <div class="work-foot">
            <div class="work-tech-row">
              <span
                v-for="tid in item.topTech"
                :key="tid"
                class="work-tech-pill"
              >
                {{ techById[tid]?.name || tid }}
              </span>
            </div>
            <span class="work-cta">
              {{ t('works.openTour') }}
              <span aria-hidden="true">↗</span>
            </span>
          </div>
        </div>
      </article>
    </TransitionGroup>

    <!-- 复用完整图文 + 指标 + 分层架构弹窗 -->
    <ProjectShowcaseModal
      :project="activeShowcaseProject"
      :tech-by-id="techById"
      @close="activeShowcaseId = ''"
    />
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import ProjectShowcaseModal from './ProjectShowcaseModal.vue'
import { useLocale } from '../composables/useLocale.js'

const { t, isEn, projects, techStack } = useLocale()

const sectionRef = ref(null)
const revealed = ref(false)
const activeCat = ref('all')
const activeShowcaseId = ref('')
let observer = null

const techById = computed(() =>
  Object.fromEntries(techStack.value.map((item) => [item.id, item])),
)

const categories = computed(() => [
  { id: 'all', label: isEn.value ? 'All (6)' : '全部 (6)' },
  { id: 'twin', label: isEn.value ? '3D Twin' : '3D 孪生' },
  { id: 'tool', label: isEn.value ? 'Desktop & AI' : '桌面 / 工具' },
  { id: 'enterprise', label: isEn.value ? 'Enterprise' : '企业平台' },
  { id: 'app', label: isEn.value ? 'Cloud & Apps' : '云 / 跨端' },
])

const WORK_SPECS = [
  {
    id: 'plant-station-3d-studio',
    cat: 'twin',
    badge: '3D DIGITAL TWIN',
    layoutClass: 'slot-hero',
    accentColor: '#38bdf8',
    topTech: ['threejs', 'react', 'nestjs', 'postgresql'],
    zhTitle: 'Plant Station 3D Studio · 全栈数字孪生',
    enTitle: 'Plant Station 3D Studio',
    zhDesc: 'Blender 4.5 写实资产管线 × Three.js 命令式内核 × NestJS/PG16 实时遥测',
    enDesc: 'Blender PBR pipeline × decoupled Three.js core × NestJS/PG16 live telemetry',
  },
  {
    id: 'git-branch-studio',
    cat: 'tool',
    badge: 'RUST · MCP APPS',
    layoutClass: 'slot-side',
    accentColor: '#fb923c',
    topTech: ['rust', 'tauri', 'react', 'mcp'],
    zhTitle: 'Git Branch Studio v1.0.0',
    enTitle: 'Git Branch Studio v1.0.0',
    zhDesc: '一核双通道多形态：桌面端 · IDE 扩展 · 发布大师 · 代码热力图 · 15 个 MCP 工具',
    enDesc: 'One Rust core for desktop, IDE extension, Release Master & 15 MCP tools',
  },
  {
    id: 'mts-test-platform',
    cat: 'enterprise',
    badge: 'IOT PROTOCOL',
    layoutClass: 'slot-side',
    accentColor: '#2dd4bf',
    topTech: ['vue3', 'ts', 'pinia', 'element-plus'],
    zhTitle: 'MTS · 远传通讯测试平台',
    enTitle: 'MTS · Remote Metering Platform',
    zhDesc: '1:N 协议资产化 · 上下行帧架构蓝图 · 三层 HEX 拆帧解析 · 分层密钥',
    enDesc: '1:N protocol drafts · frame blueprint · 3-layer HEX parser · tiered keys',
  },
  {
    id: 'davflare',
    cat: 'app',
    badge: 'CLOUDFLARE R2',
    layoutClass: 'slot-mini',
    accentColor: '#f59e0b',
    topTech: ['react', 'pages', 'r2'],
    zhTitle: 'Davflare · 个人云盘',
    enTitle: 'Davflare · Personal Drive',
    zhDesc: '零服务器 R2 网盘、图床、WebDAV 与书签工作区',
    enDesc: 'Zero-server R2 drive, image host, WebDAV & bookmarks',
  },
  {
    id: 'ink-shelf',
    cat: 'app',
    badge: 'FLUTTER APP',
    layoutClass: 'slot-mini',
    accentColor: '#a78bfa',
    topTech: ['flutter', 'dart', 'riverpod'],
    zhTitle: '墨架 · InkShelf',
    enTitle: 'InkShelf (Flutter)',
    zhDesc: 'Android / iOS / Web 三端本地阅读器与听书引擎',
    enDesc: 'Cross-platform local novel reader with TTS & sources',
  },
  {
    id: 'genius-desk',
    cat: 'tool',
    badge: 'FINANCE VIZ',
    layoutClass: 'slot-mini',
    accentColor: '#10b981',
    topTech: ['nextjs', 'ts', 'echarts'],
    zhTitle: '天才交易台',
    enTitle: 'Genius Trading Desk',
    zhDesc: 'A 股延迟盯盘看板、因子评分与全球 ETF 走势',
    enDesc: 'Delayed A-share desk, factor scoring & ETF charts',
  },
]

const allWorks = computed(() => {
  const byId = Object.fromEntries(projects.value.map((p) => [p.id, p]))
  return WORK_SPECS.map((spec) => {
    const project = byId[spec.id]
    if (!project) return null
    return {
      ...spec,
      project,
      cover: project.showcase?.gallery?.[0]?.src || '',
      shortTitle: isEn.value ? spec.enTitle : spec.zhTitle,
      shortDesc: isEn.value ? spec.enDesc : spec.zhDesc,
      metrics: spec.layoutClass === 'slot-hero'
        ? (project.showcase?.metrics || []).slice(0, 4)
        : spec.layoutClass === 'slot-side'
          ? (project.showcase?.metrics || []).slice(0, 2)
          : [],
    }
  }).filter(Boolean)
})

const visibleWorks = computed(() => {
  if (activeCat.value === 'all') return allWorks.value
  return allWorks.value.filter((item) => item.cat === activeCat.value)
})

const activeShowcaseProject = computed(() => {
  if (!activeShowcaseId.value) return null
  const found = projects.value.find((p) => p.id === activeShowcaseId.value)
  return found?.showcase ? found : null
})

/* ---------- 鼠标跟随 3D 微倾斜 + 聚光灯高光 ---------- */
function onCardMove(e) {
  const card = e.currentTarget
  if (!card || e.pointerType === 'touch') return
  const rect = card.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width
  const py = (e.clientY - rect.top) / rect.height
  const rx = (0.5 - py) * 5.2
  const ry = (px - 0.5) * 5.8
  card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
  card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  card.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
  card.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
}

function onCardLeave(e) {
  const card = e.currentTarget
  if (!card) return
  card.style.setProperty('--rx', '0deg')
  card.style.setProperty('--ry', '0deg')
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !sectionRef.value) {
    revealed.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        revealed.value = true
        observer?.disconnect()
        observer = null
      }
    },
    { threshold: 0.08 },
  )
  observer.observe(sectionRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style scoped>
.works-showcase {
  position: relative;
  z-index: 6;
  width: min(1220px, calc(100% - 2rem));
  margin: -0.9rem auto 0;
  padding-top: 0.5rem;
  scroll-margin-top: 78px;
}

/* ---------- 头部标题与筛选栏 ---------- */
.works-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  margin-bottom: 1.2rem;
}

.works-kicker {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid var(--accent-ring);
  padding: 0.18rem 0.68rem;
  border-radius: 999px;
  margin-bottom: 0.45rem;
}

.works-title-block h2 {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2rem);
  font-weight: 850;
  letter-spacing: -0.025em;
}

.works-sub {
  margin: 0.3rem 0 0;
  font-size: 0.9rem;
  color: var(--muted);
}

.works-head-right {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.works-filters {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.24rem;
  padding: 0.24rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow);
}

.works-filter-pill {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.3rem 0.78rem;
  border-radius: 999px;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.works-filter-pill:hover {
  color: var(--ink);
}

.works-filter-pill.active {
  background: var(--accent-grad);
  color: #ffffff;
  box-shadow: 0 6px 14px -6px var(--accent-ring);
}

.works-all-link {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  padding: 0.36rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--accent-ring);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.works-all-link:hover {
  transform: translateX(2px);
  border-color: var(--accent);
}

/* ---------- 非对称 Bento 橱窗网格 ---------- */
.works-bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.05rem;
}

.work-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid var(--line);
  background: #0d1424;
  color: #f8fafc;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-shadow: var(--shadow-lg);
  transform-style: preserve-3d;
  opacity: 0;
  transform: perspective(1000px) translateY(24px) rotateX(0deg) rotateY(0deg);
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) var(--stagger, 0ms),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.24s ease,
    box-shadow 0.28s ease;
}

.works-showcase.revealed .work-card {
  opacity: 1;
  transform: perspective(1000px) translateY(0) rotateX(var(--rx)) rotateY(var(--ry));
}

.work-card:hover {
  border-color: color-mix(in srgb, var(--w-accent, var(--accent)) 65%, transparent);
  box-shadow:
    0 24px 52px -18px rgba(2, 6, 23, 0.58),
    0 0 0 1px color-mix(in srgb, var(--w-accent, var(--accent)) 35%, transparent);
}

/* 桌面非对称排布（全部视图：3 大主力 + 3 小卡） */
.work-card.slot-hero {
  grid-column: span 7;
  grid-row: span 2;
  min-height: 468px;
}

.work-card.slot-side {
  grid-column: span 5;
  min-height: 226px;
}

.work-card.slot-mini {
  grid-column: span 4;
  min-height: 214px;
}

/* 分类筛选时自动等宽舒展 */
.works-bento.is-filtered .work-card {
  grid-column: span 6;
  grid-row: span 1;
  min-height: 270px;
}

.works-bento.is-filtered .work-card:only-child {
  grid-column: span 12;
  min-height: 360px;
}

/* 聚光灯径向高光 */
.work-spotlight {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    color-mix(in srgb, var(--w-accent, #38bdf8) 22%, transparent),
    transparent 62%
  );
  transition: opacity 0.25s ease;
}

.work-card:hover .work-spotlight {
  opacity: 1;
}

.work-border-glow {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  border-radius: 22px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

/* 封面层 */
.work-media {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  background: linear-gradient(135deg, #0b1220 0%, #17233b 100%);
}

.work-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), filter 0.4s ease;
}

.work-img.contain {
  object-fit: contain;
  padding: 0.75rem 0.75rem 3.5rem;
  object-position: center top;
}

.work-card:hover .work-img {
  transform: scale(1.06);
}

.work-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(6, 11, 22, 0.12) 0%, rgba(6, 11, 22, 0.42) 48%, rgba(6, 11, 22, 0.94) 100%);
}

.slot-hero .work-scrim {
  background:
    linear-gradient(180deg, rgba(6, 11, 22, 0.08) 0%, rgba(6, 11, 22, 0.34) 45%, rgba(6, 11, 22, 0.94) 100%);
}

.work-cat-badge {
  position: absolute;
  top: 0.9rem;
  left: 0.95rem;
  z-index: 2;
  padding: 0.22rem 0.62rem;
  border-radius: 999px;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: #ffffff;
  background: rgba(15, 23, 42, 0.62);
  border: 1px solid color-mix(in srgb, var(--w-accent, #fff) 55%, rgba(255, 255, 255, 0.25));
  backdrop-filter: blur(8px);
}

.work-period {
  position: absolute;
  top: 0.9rem;
  right: 0.95rem;
  z-index: 2;
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(226, 232, 240, 0.88);
  padding: 0.18rem 0.56rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.56);
  backdrop-filter: blur(8px);
}

/* 内容层 */
.work-body {
  position: relative;
  z-index: 4;
  padding: 1.15rem 1.3rem 1.18rem;
  display: flex;
  flex-direction: column;
  gap: 0.58rem;
}

.slot-hero .work-body {
  padding: 1.55rem 1.65rem 1.5rem;
  gap: 0.72rem;
}

.work-title-wrap h3 {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 800;
  line-height: 1.3;
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
}

.slot-hero .work-title-wrap h3 {
  font-size: clamp(1.38rem, 2.2vw, 1.78rem);
}

.work-tagline {
  margin: 0.28rem 0 0;
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(226, 232, 240, 0.84);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.work-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.work-metric-chip {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3rem;
  padding: 0.22rem 0.58rem;
  border-radius: 9px;
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(8px);
}

.work-metric-chip strong {
  font-size: 0.78rem;
  color: var(--w-accent, #38bdf8);
}

.work-metric-chip small {
  font-size: 0.66rem;
  color: rgba(203, 213, 225, 0.82);
}

.work-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.2rem;
}

.work-tech-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.work-tech-pill {
  padding: 0.12rem 0.48rem;
  border-radius: 6px;
  font-size: 0.68rem;
  font-weight: 600;
  color: rgba(241, 245, 249, 0.9);
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.work-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--w-accent, #38bdf8);
  white-space: nowrap;
  transform: translateY(2px);
  opacity: 0.88;
  transition: transform 0.22s ease, opacity 0.22s ease;
}

.work-card:hover .work-cta {
  transform: translateY(0) translateX(2px);
  opacity: 1;
}

/* TransitionGroup 筛选重排动效 */
.works-pop-enter-active,
.works-pop-leave-active {
  transition: opacity 0.28s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.works-pop-enter-from,
.works-pop-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.works-pop-move {
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 响应式 */
@media (max-width: 980px) {
  .work-card.slot-hero {
    grid-column: span 12;
    grid-row: span 1;
    min-height: 320px;
  }
  .work-card.slot-side {
    grid-column: span 6;
    min-height: 230px;
  }
  .work-card.slot-mini {
    grid-column: span 4;
    min-height: 200px;
  }
}

@media (max-width: 760px) {
  .works-showcase {
    width: min(100% - 1.1rem, 920px);
    margin-top: -0.4rem;
  }
  .works-head {
    flex-direction: column;
    align-items: flex-start;
  }
  .work-card.slot-hero,
  .work-card.slot-side,
  .work-card.slot-mini,
  .works-bento.is-filtered .work-card {
    grid-column: span 12;
    min-height: 236px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .work-card {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .work-img {
    transition: none !important;
  }
}
</style>
