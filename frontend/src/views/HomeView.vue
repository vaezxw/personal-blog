<template>
  <div class="cosmos-home">
    <!-- ========== 1. 昼/夜双壁纸沉浸式 Hero Banner ========== -->
    <section class="hero-cosmos" :class="{ 'is-day-hero': isDayPhoto }" :aria-label="t('home.title')">
      <!-- 昼：晨曦晴空云海雪山 | 夜：深空地球宇航员（支持自定义 URL 与纯星云切换） -->
      <img
        v-if="usePhotoWallpaper"
        :src="activeWallpaperSrc"
        alt=""
        class="cosmos-photo-bg"
        aria-hidden="true"
      />
      <div v-if="usePhotoWallpaper" class="cosmos-photo-scrim" aria-hidden="true"></div>

      <!-- 深空多层极光星云 + 发光行星弧线 SVG（纯星云模式或夜间微叠加） -->
      <div v-if="!isDayPhoto" class="cosmos-nebula nebula-a" aria-hidden="true"></div>
      <div v-if="!isDayPhoto" class="cosmos-nebula nebula-b" aria-hidden="true"></div>
      <svg
        v-if="!usePhotoWallpaper"
        class="cosmos-planet"
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="planetCore" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
            <stop offset="48%" stop-color="#0e2a5c" stop-opacity="0.88" />
            <stop offset="100%" stop-color="#030712" stop-opacity="0.98" />
          </radialGradient>
          <radialGradient id="planetHalo" cx="50%" cy="50%" r="50%">
            <stop offset="68%" stop-color="#38bdf8" stop-opacity="0" />
            <stop offset="86%" stop-color="#38bdf8" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="ridgeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a" stop-opacity="0.96" />
            <stop offset="100%" stop-color="#020617" stop-opacity="1" />
          </linearGradient>
          <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0" />
            <stop offset="50%" stop-color="#bae6fd" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
          </linearGradient>
        </defs>
        <!-- 轨道弧线 -->
        <ellipse cx="420" cy="340" rx="520" ry="120" transform="rotate(-14 420 340)" fill="none" stroke="url(#orbitStroke)" stroke-width="1.2" />
        <ellipse cx="420" cy="340" rx="640" ry="155" transform="rotate(-14 420 340)" fill="none" stroke="url(#orbitStroke)" stroke-width="0.7" opacity="0.55" />
        <!-- 左侧发光行星 -->
        <circle cx="290" cy="275" r="248" fill="url(#planetHalo)" />
        <circle cx="290" cy="275" r="186" fill="url(#planetCore)" />
        <!-- 大气边缘微光 -->
        <path
          d="M 150 154 A 186 186 0 0 1 464 212"
          fill="none"
          stroke="rgba(186,230,253,0.45)"
          stroke-width="2.4"
        />
        <!-- 远景星际山脊剪影 -->
        <path
          d="M 0 560 Q 220 480 460 530 T 940 500 L 1160 445 Q 1300 420 1440 460 L 1440 620 L 0 620 Z"
          fill="url(#ridgeGrad)"
          opacity="0.72"
        />
        <!-- 右侧静谧悬崖剪影 -->
        <path
          d="M 880 620 Q 1030 438 1190 428 L 1440 446 L 1440 620 Z"
          fill="#060c1b"
          opacity="0.92"
        />
      </svg>

      <!-- Canvas 动态星尘微粒（夜间闪烁明显，日间自动柔和隐退） -->
      <canvas v-show="!isDayPhoto" ref="starCanvasRef" class="cosmos-stars" aria-hidden="true"></canvas>

      <!-- 中央代码风打字机轮播格言 -->
      <div class="cosmos-center">
        <p class="cosmos-quote mono">
          <span class="quote-text">{{ typedText }}</span>
          <span class="quote-cursor" aria-hidden="true">|</span>
        </p>
        <p class="cosmos-sub">{{ t('home.lede') }}</p>
      </div>

      <!-- 底部多层半透明波浪无缝过渡到正文底色 -->
      <svg
        class="cosmos-waves"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          class="wave-back"
          d="M0,48 C240,108 480,10 720,56 C960,102 1200,18 1440,62 L1440,120 L0,120 Z"
        />
        <path
          class="wave-mid"
          d="M0,66 C280,16 560,108 860,60 C1140,18 1310,84 1440,54 L1440,120 L0,120 Z"
        />
        <path
          class="wave-front"
          d="M0,84 C320,38 640,114 960,74 C1180,46 1340,90 1440,72 L1440,120 L0,120 Z"
        />
      </svg>
    </section>

    <!-- ========== 2. 主体左宽右窄经典双栏（首屏露出一截） ========== -->
    <div class="cosmos-main">
      <!-- 左侧主栏 (73%) -->
      <section class="cosmos-feed" aria-live="polite">
        <!-- 顶部精选项目轮播横幅 -->
        <div
          class="featured-carousel"
          @mouseenter="pauseCarousel"
          @mouseleave="resumeCarousel"
        >
          <div
            v-for="(slide, idx) in featuredSlides"
            :key="slide.id"
            class="carousel-slide"
            :class="{ active: idx === activeSlide }"
          >
            <img :src="slide.img" :alt="slide.title" class="carousel-img" />
            <div class="carousel-scrim" aria-hidden="true"></div>
            <div class="carousel-content">
              <span class="carousel-badge mono">{{ slide.badge }}</span>
              <h2>{{ slide.title }}</h2>
              <p>{{ slide.desc }}</p>
              <RouterLink :to="slide.to" class="carousel-cta">
                {{ t('home.carouselView') }}
                <span aria-hidden="true">›</span>
              </RouterLink>
            </div>
          </div>

          <div class="carousel-dots" role="tablist" :aria-label="t('home.pinned')">
            <button
              v-for="(slide, idx) in featuredSlides"
              :key="slide.id"
              type="button"
              class="carousel-dot"
              :class="{ active: idx === activeSlide }"
              :aria-selected="idx === activeSlide"
              :aria-label="slide.title"
              @click="activeSlide = idx"
            ></button>
          </div>
        </div>

        <!-- 离线预览友好提示（仅在本地 npm run dev 未连 D1 后端时出现） -->
        <div v-if="usingPreviewFallback" class="offline-tip">
          <span class="offline-badge mono">PREVIEW</span>
          <span>
            {{
              isEn
                ? 'Local backend is offline — showing sample posts. Deploy to Cloudflare Pages or run wrangler pages dev for live D1 data.'
                : '当前为本地纯前端热更新预览，暂未连接 D1 后端，已为你展示示例文章卡片。'
            }}
          </span>
        </div>

        <!-- 文章状态 -->
        <div v-if="loading && !displayPosts.length" class="feed-state panel muted">
          {{ t('home.loading') }}
        </div>
        <div v-else-if="!loading && displayPosts.length === 0" class="feed-state panel muted">
          {{ t('home.empty') }}
        </div>

        <!-- 斜切全出血 · 左右交替文章卡片流 -->
        <div v-else class="diag-stream">
          <article
            v-for="(post, idx) in displayPosts"
            :key="post.id"
            class="diag-card"
            :class="{ reverse: idx % 2 === 1 }"
          >
            <!-- 全出血封面底层（优先显示真实封面/正文首图/主题实拍） -->
            <div
              class="diag-cover"
              :class="[`pattern-${coverFor(post).pattern}`, { 'has-img': Boolean(coverFor(post).image) }]"
              :style="coverFor(post).style"
              aria-hidden="true"
            >
              <img
                v-if="coverFor(post).image"
                :src="coverFor(post).image"
                alt=""
                class="diag-cover-img"
                loading="lazy"
              />
              <template v-else>
                <span class="cover-orb cover-orb-1"></span>
                <span class="cover-orb cover-orb-2"></span>
                <span class="cover-glyph">{{ coverFor(post).glyph }}</span>
              </template>
              <span class="cover-tag mono">{{ coverFor(post).label }}</span>
            </div>

            <!-- 斜切深色玻璃文字面板 -->
            <div class="diag-text-panel">
              <div class="diag-badges">
                <span v-if="idx === 0" class="pin-badge">{{ t('home.pinned') }}</span>
                <span v-if="post.repostOf" class="pin-badge ghost">{{ t('post.repostBadge') }}</span>
                <span v-if="post.visibility === 'friends'" class="pin-badge ghost">{{ t('post.badgeFriends') }}</span>
                <span v-else-if="post.visibility === 'private'" class="pin-badge muted">{{ t('post.badgePrivate') }}</span>
              </div>

              <h3 class="diag-title">
                <RouterLink :to="{ name: 'post', params: { slug: post.slug } }">
                  {{ post.title }}
                </RouterLink>
              </h3>

              <RouterLink
                v-if="post.repostOf"
                class="diag-repost"
                :to="{ name: 'post', params: { slug: post.repostOf.slug } }"
                @click.stop
              >
                <span>{{ t('post.repostSource') }}</span>
                <strong>{{ post.repostOf.title }}</strong>
                <span>@{{ post.repostOf.authorUsername }}</span>
              </RouterLink>

              <p class="diag-excerpt">{{ plainExcerpt(post.excerpt || post.content) }}</p>

              <div class="diag-meta">
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 2v4M16 2v4M3 10h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                  <time :datetime="post.createdAt">{{ formatDate(post.createdAt) }}</time>
                </span>
                <span class="meta-sep">|</span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
                  {{ t('home.views', { count: post.viewCount || 0 }) }}
                </span>
                <span class="meta-sep">|</span>
                <span class="meta-item">{{ coverFor(post).label }}</span>
                <RouterLink
                  v-if="post.authorUsername"
                  class="meta-author"
                  :to="{ name: 'user', params: { username: post.authorUsername } }"
                >
                  @{{ post.authorUsername }}
                </RouterLink>
              </div>
            </div>

            <!-- 整卡点击热区 -->
            <RouterLink
              :to="post.demoTo || { name: 'post', params: { slug: post.slug } }"
              class="diag-cover-link"
              :aria-label="post.title"
            />
          </article>
        </div>
      </section>

      <!-- 右侧粘性精品侧边栏 (27%) -->
      <aside class="cosmos-sidebar">
        <!-- 1. 博主名片卡 -->
        <div class="side-card author-card">
          <div class="author-banner" aria-hidden="true">
            <div class="banner-wave"></div>
          </div>
          <div class="author-avatar-ring">
            <img src="/logo-mark.svg" alt="VAE" class="author-avatar" />
          </div>
          <h3 class="author-name">{{ profile.name }}</h3>
          <p class="author-role">{{ t('home.sidebarRole') }}</p>
          <p class="author-bio">{{ t('home.sidebarBio') }}</p>
          <div class="social-divider">
            <span>{{ isEn ? 'Social' : '社交账号' }}</span>
          </div>
          <div class="author-socials">
            <a :href="profile.github" target="_blank" rel="noopener" class="social-btn" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>
            </a>
            <a :href="`mailto:${profile.email}`" class="social-btn" title="Email">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </a>
            <RouterLink to="/about" class="social-btn primary" :title="t('home.exploreAbout')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 19.5c1.5-3.3 4.2-4.8 7-4.8s5.5 1.5 7 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </RouterLink>
            <button type="button" class="social-btn" :title="t('tip.open')" @click="tipOpen = true">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7-4.4-8.8-8.6C1.8 8.7 4 5.5 7.4 5.5c1.9 0 3.3 1 4.6 2.5 1.3-1.5 2.7-2.5 4.6-2.5 3.4 0 5.6 3.2 4.2 6.4-1.8 4.2-8.8 8.6-8.8 8.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>

        <!-- 2. 站点概况与跳动计数卡 -->
        <div class="side-card stats-card">
          <h3 class="side-heading">⏳ {{ t('home.siteStatsTitle') }}</h3>
          <div class="big-stat-row">
            <div class="big-clock" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="3" opacity="0.22"/>
                <circle cx="24" cy="26" r="16" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="68 38" stroke-linecap="round"/>
                <path d="M24 17v9l6 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10 12 15 8M38 12l-5-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="big-num-wrap">
              <span class="big-num mono">{{ animViews }}</span>
              <span class="big-unit">{{ t('home.statsViews') }}</span>
            </div>
          </div>
          <div class="mini-stats-grid">
            <div class="mini-stat-box">
              <strong class="mono">{{ displayPosts.length }}</strong>
              <span>{{ t('home.statsPosts') }}</span>
            </div>
            <div class="mini-stat-box">
              <strong class="mono">{{ totalLikes }}</strong>
              <span>{{ t('home.statsLikes') }}</span>
            </div>
            <div class="mini-stat-box">
              <strong class="mono">{{ totalComments }}</strong>
              <span>{{ isEn ? 'Notes' : '评论' }}</span>
            </div>
          </div>
        </div>

        <!-- 3. 热门文章全出血横卡 -->
        <div v-if="hotPosts.length" class="side-card">
          <h3 class="side-heading">🔥 {{ t('home.hotTitle') }}</h3>
          <div class="hot-cards">
            <RouterLink
              v-for="(item, idx) in hotPosts"
              :key="item.id"
              :to="item.demoTo || { name: 'post', params: { slug: item.slug } }"
              class="hot-banner-card"
              :style="coverFor(item).style"
            >
              <img
                v-if="coverFor(item).image"
                :src="coverFor(item).image"
                alt=""
                class="hot-banner-img"
                loading="lazy"
              />
              <span class="hot-scrim" aria-hidden="true"></span>
              <span class="hot-badge mono" :class="`rank-${idx + 1}`">{{ idx + 1 }}</span>
              <strong class="hot-banner-title">{{ item.title }}</strong>
            </RouterLink>
          </div>
        </div>

        <!-- 4. 学无止境 · 技术栈云 -->
        <div class="side-card">
          <div class="side-heading-row">
            <h3 class="side-heading">🎓 {{ t('home.techCloudTitle') }}</h3>
            <RouterLink to="/about" class="side-more">{{ t('home.allAbout') }} ›</RouterLink>
          </div>
          <div class="tech-cloud">
            <RouterLink
              v-for="tech in featuredTech"
              :key="tech.id"
              to="/about"
              class="tech-pill"
              :style="{ '--tc': tech.color }"
            >
              <span class="tech-pill-dot"></span>
              {{ tech.name }}
            </RouterLink>
          </div>
        </div>

        <!-- 5. 快捷探索 -->
        <div class="side-card">
          <h3 class="side-heading">🧩 {{ t('home.quickLinksTitle') }}</h3>
          <div class="quick-links">
            <RouterLink to="/about" class="quick-link">
              <span>{{ t('home.quickAbout') }}</span>
              <span aria-hidden="true">↗</span>
            </RouterLink>
            <RouterLink to="/tools" class="quick-link">
              <span>{{ t('home.quickTools') }}</span>
              <span aria-hidden="true">↗</span>
            </RouterLink>
            <RouterLink to="/chat" class="quick-link">
              <span>{{ t('home.quickChat') }}</span>
              <span aria-hidden="true">↗</span>
            </RouterLink>
            <RouterLink to="/admin" class="quick-link">
              <span>{{ t('home.quickStudio') }}</span>
              <span aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>

    <TipJarModal v-model:open="tipOpen" />
  </div>
</template>

<script>
export default { name: 'HomeView' }
</script>

<script setup>
import { computed, onActivated, onMounted, onUnmounted, ref, watch } from 'vue'
import { fetchPostsCached } from '../api'
import TipJarModal from '../components/TipJarModal.vue'
import { useLocale } from '../composables/useLocale.js'
import {
  DEFAULT_DAY_WALLPAPER,
  DEFAULT_NIGHT_WALLPAPER,
  useSitePrefs,
} from '../composables/useSitePrefs.js'
import { useTheme } from '../composables/useTheme.js'
import { toPlainExcerpt } from '../utils/markdownUpload.js'
import { getPostCover } from '../utils/postCover.js'

const { t, isEn, profile, techStack, formatDate } = useLocale()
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
const posts = ref([])
const loading = ref(true)
const error = ref('')
const tipOpen = ref(false)
const ready = ref(false)

/* ---------- 代码风打字机 ---------- */
const quotesZh = [
  'console.log("记录技术、项目与偶尔的想法。")',
  'print("把复杂业务拆成可维护的前端模块")',
  'fn build() -> "3D 数字孪生 · 桌面工具 · Web"',
  'echo "写给未来的自己，也写给路过的你 ✨"',
]
const quotesEn = [
  'console.log("Notes on code, builds & life.")',
  'print("Turning complexity into clean modules")',
  'fn build() -> "3D Twin · Desktop · Web"',
  'echo "For future me, and anyone passing by ✨"',
]
const typedText = ref('')
let typeTimer = null
let quoteIdx = 0
let charIdx = 0
let deleting = false

function stepTypewriter() {
  const list = isEn.value ? quotesEn : quotesZh
  const current = list[quoteIdx % list.length]
  if (!deleting) {
    charIdx += 1
    typedText.value = current.slice(0, charIdx)
    if (charIdx >= current.length) {
      deleting = true
      typeTimer = setTimeout(stepTypewriter, 2000)
      return
    }
    typeTimer = setTimeout(stepTypewriter, 62)
  } else {
    charIdx -= 1
    typedText.value = current.slice(0, charIdx)
    if (charIdx <= 0) {
      deleting = false
      quoteIdx = (quoteIdx + 1) % list.length
      typeTimer = setTimeout(stepTypewriter, 320)
      return
    }
    typeTimer = setTimeout(stepTypewriter, 30)
  }
}

/* ---------- 动态星尘微粒 Canvas ---------- */
const starCanvasRef = ref(null)
let starRaf = 0

function initStars() {
  const canvas = starCanvasRef.value
  if (!canvas || typeof window === 'undefined') return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let w = 0
  let h = 0
  const stars = Array.from({ length: 72 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.88,
    r: Math.random() * 1.65 + 0.45,
    a: Math.random() * 0.65 + 0.25,
    vx: (Math.random() - 0.5) * 0.00018,
    vy: (Math.random() - 0.5) * 0.00012,
    gold: Math.random() > 0.72,
    phase: Math.random() * Math.PI * 2,
  }))

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()

  function draw(now = 0) {
    ctx.clearRect(0, 0, w, h)
    for (const s of stars) {
      if (!reduceMotion) {
        s.x = (s.x + s.vx + 1) % 1
        s.y = (s.y + s.vy + 0.88) % 0.88
      }
      const twinkle = 0.65 + 0.35 * Math.sin(now * 0.002 + s.phase)
      const alpha = s.a * twinkle
      ctx.beginPath()
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
      ctx.fillStyle = s.gold
        ? `rgba(253, 224, 138, ${alpha.toFixed(3)})`
        : `rgba(224, 242, 254, ${alpha.toFixed(3)})`
      ctx.fill()
    }
    if (!reduceMotion) {
      starRaf = requestAnimationFrame(draw)
    }
  }
  draw(0)
  window.addEventListener('resize', resize, { passive: true })
  return () => {
    window.removeEventListener('resize', resize)
    if (starRaf) cancelAnimationFrame(starRaf)
  }
}

/* ---------- 精选项目轮播 ---------- */
const featuredSlides = computed(() => [
  {
    id: 'p3d',
    badge: 'FULL-STACK 3D',
    title: isEn.value
      ? 'Plant Station 3D Studio · Digital Twin'
      : 'Plant Station 3D Studio · 工业数字孪生全栈平台',
    desc: isEn.value
      ? 'Three.js + Blender KTX2/Meshopt + NestJS + PG16 + MQTT/WS'
      : 'React 18 + Three.js + Blender 写实管线 + NestJS / PG16 / MQTT 实时遥测',
    img: '/projects/plant-station-3d/01-studio-3d.webp',
    to: '/about',
  },
  {
    id: 'gbs',
    badge: 'DESKTOP · V1.0.0',
    title: isEn.value
      ? 'Git Branch Studio v1.0.0'
      : 'Git Branch Studio v1.0.0 · 多仓治理与发布管控台',
    desc: isEn.value
      ? 'Rust + Tauri v2 + VS Code/Cursor .vsix + 15 MCP Apps Tools'
      : '一核双通道多形态：桌面端 · IDE 扩展 · AI 平台 MCP Apps · 热力图报表',
    img: '/projects/git-branch-studio/01-swimlane-canvas.webp',
    to: '/about',
  },
  {
    id: 'mts',
    badge: 'IOT PLATFORM',
    title: isEn.value
      ? 'MTS · Remote Metering Test Platform'
      : 'MTS · 远传通讯测试平台',
    desc: isEn.value
      ? 'Vue 3 + TS Protocol Codec · 3-Layer HEX Parser · Tiered Keys'
      : '协议 1:N 资产化 · 上下行帧架构 · 三层拆帧解析 · 差分升级闭环',
    img: '/projects/mts-test-platform/01-mts-workbench.svg',
    to: '/about',
  },
])

const activeSlide = ref(0)
let carouselTimer = null
function startCarousel() {
  stopCarousel()
  carouselTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % featuredSlides.value.length
  }, 4800)
}
function stopCarousel() {
  if (carouselTimer) {
    clearInterval(carouselTimer)
    carouselTimer = null
  }
}
function pauseCarousel() { stopCarousel() }
function resumeCarousel() { startCarousel() }

const demoPosts = computed(() => [
  {
    id: 'demo-p3d',
    slug: 'plant-station-3d-fullstack',
    title: isEn.value
      ? 'Plant Station 3D Studio: Cutting Draw Calls by 58% with Three.js & NestJS'
      : 'Plant Station 3D Studio 全栈实践：Draw Call 直降 58% 的渲染与后端架构',
    excerpt: isEn.value
      ? 'How we combined Blender KTX2/Meshopt, InstancedMesh batching, PG16 date_bin downsampling, and Aliyun OSS into a low-code digital twin platform.'
      : '从 Blender 4.5 + Cycles AO + KTX2/Meshopt 资产管线，到前端自动合批与 NestJS + PG16 date_bin 时序降采样的全链路优化笔记。',
    createdAt: '2026-12-28T10:00:00Z',
    viewCount: 1248,
    likeCount: 68,
    commentCount: 12,
    authorUsername: 'VAE',
    coverUrl: '/projects/plant-station-3d/02-present-twin.webp',
    demoTo: '/about',
  },
  {
    id: 'demo-gbs',
    slug: 'git-branch-studio-v1',
    title: isEn.value
      ? 'Git Branch Studio v1.0.0: One Rust Core for Desktop, IDE & AI MCP Apps'
      : 'Git Branch Studio v1.0.0：用一套 Rust 内核驱动桌面端、IDE 扩展与 MCP Apps',
    excerpt: isEn.value
      ? 'Building cross-repo Release Master, Patch-ID hotfix tracking, commit heatmap analytics, and PreToolUse safety guardrails with Cargo Workspace.'
      : '聊聊如何用 Cargo Workspace 拆分 gbs-core 与 gbs-cli，落地发布大师跨仓管控、代码热力图报表与 15 个 AI MCP 治理工具。',
    createdAt: '2026-12-20T09:30:00Z',
    viewCount: 936,
    likeCount: 54,
    commentCount: 9,
    authorUsername: 'VAE',
    coverUrl: '/projects/git-branch-studio/02-tree-workbench.webp',
    demoTo: '/about',
  },
  {
    id: 'demo-mts',
    slug: 'mts-protocol-engine',
    title: isEn.value
      ? 'Designing MTS: A Visual Protocol Codec & 3-Layer HEX Debugger in Vue 3'
      : 'MTS 远传通讯测试平台：用 Vue 3 + TypeScript 打造可视化协议编解码引擎',
    excerpt: isEn.value
      ? 'Supporting 1:N protocol drafts, variable-length frames, Web Crypto tiered keys, and chromeless micro-app embedding for smart metering R&D.'
      : '围绕水表/燃气表研发痛点，拆解 1:N 协议草稿冻结机制、嵌套循环位域编解码、三层拆帧解析与分层通信密钥托管。',
    createdAt: '2026-12-12T08:15:00Z',
    viewCount: 782,
    likeCount: 41,
    commentCount: 7,
    authorUsername: 'VAE',
    coverUrl: '/projects/mts-test-platform/02-mts-protocol-engine.svg',
    demoTo: '/about',
  },
])

const usingPreviewFallback = computed(() => !loading.value && Boolean(error.value) && !posts.value.length)
const displayPosts = computed(() => (posts.value.length ? posts.value : usingPreviewFallback.value ? demoPosts.value : []))

/* ---------- 统计与 Count-up ---------- */
const totalViews = computed(() =>
  displayPosts.value.reduce((sum, p) => sum + Number(p.viewCount || 0), 0),
)
const totalLikes = computed(() =>
  displayPosts.value.reduce((sum, p) => sum + Number(p.likeCount || 0), 0),
)
const totalComments = computed(() =>
  displayPosts.value.reduce((sum, p) => sum + Number(p.commentCount || 0), 0),
)
const animViews = ref(0)

watch(totalViews, (target) => {
  const start = animViews.value
  const diff = target - start
  if (diff === 0) return
  const t0 = performance.now()
  const dur = 680
  function tick(now) {
    const p = Math.min(1, (now - t0) / dur)
    const ease = 1 - Math.pow(1 - p, 3)
    animViews.value = Math.round(start + diff * ease)
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}, { immediate: true })

const hotPosts = computed(() =>
  [...displayPosts.value]
    .sort((a, b) => Number(b.viewCount || 0) + Number(b.likeCount || 0) * 5 - (Number(a.viewCount || 0) + Number(a.likeCount || 0) * 5))
    .slice(0, 4),
)

const featuredTech = computed(() => {
  const prefer = ['vue3', 'react', 'ts', 'threejs', 'rust', 'tauri', 'nestjs', 'postgresql', 'vite', 'mcp', 'mqtt', 'd1', 'echarts', 'flutter', 'swiftui', 'pinia']
  const byId = Object.fromEntries(techStack.value.map((it) => [it.id, it]))
  return prefer.map((id) => byId[id]).filter(Boolean)
})

function coverFor(post) {
  return getPostCover(post)
}

function plainExcerpt(text) {
  return toPlainExcerpt(text, 128)
}

async function loadPosts({ force = false, showLoading = false } = {}) {
  if (showLoading && !posts.value.length) loading.value = true
  error.value = ''
  try {
    const data = await fetchPostsCached({ force })
    posts.value = Array.isArray(data) ? data : []
  } catch (err) {
    if (!posts.value.length) error.value = err.message || t('home.loadFailed')
  } finally {
    loading.value = false
  }
}

let cleanupStars = null

onMounted(async () => {
  stepTypewriter()
  startCarousel()
  cleanupStars = initStars()
  await loadPosts({ showLoading: true })
  ready.value = true
})

onActivated(() => {
  if (!ready.value) return
  loadPosts({ force: false, showLoading: false })
})

onUnmounted(() => {
  if (typeTimer) clearTimeout(typeTimer)
  stopCarousel()
  if (cleanupStars) cleanupStars()
})
</script>

<style scoped>
.cosmos-home {
  width: 100%;
}

/* ---------- 1. 深空全宽 Hero Banner ---------- */
.hero-cosmos {
  position: relative;
  width: 100%;
  height: clamp(390px, 68vh, 650px);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse 80% 70% at 32% 28%, #0e244d 0%, #060d1f 58%, #02050c 100%);
}

html[data-accent='teal'] .hero-cosmos {
  background: radial-gradient(ellipse 80% 70% at 32% 28%, #0a3438 0%, #06141d 58%, #02070a 100%);
}

html[data-accent='violet'] .hero-cosmos {
  background: radial-gradient(ellipse 80% 70% at 32% 28%, #25134e 0%, #0b0b22 58%, #03040c 100%);
}

.cosmos-photo-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 62%;
  pointer-events: none;
  animation: heroSlowZoom 28s ease-in-out infinite alternate;
}

.hero-cosmos.is-day-hero .cosmos-photo-bg {
  object-position: center 78%;
}

.cosmos-photo-scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 60% 45% at 50% 46%, rgba(2, 6, 23, 0.34) 0%, transparent 100%),
    linear-gradient(180deg, rgba(2, 6, 23, 0.36) 0%, rgba(2, 6, 23, 0.08) 45%, rgba(2, 6, 23, 0.62) 100%);
}

@keyframes heroSlowZoom {
  from { transform: scale(1); }
  to { transform: scale(1.06); }
}

.cosmos-nebula {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.nebula-a {
  width: 520px;
  height: 520px;
  top: -120px;
  left: 6%;
  background: var(--accent);
  opacity: 0.24;
}

.nebula-b {
  width: 480px;
  height: 480px;
  bottom: 40px;
  right: 8%;
  background: var(--accent-2);
  opacity: 0.2;
}

.cosmos-planet,
.cosmos-stars {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hero-cosmos.is-day-hero .cosmos-photo-scrim {
  background:
    radial-gradient(ellipse 65% 45% at 50% 42%, rgba(255, 255, 255, 0.24) 0%, transparent 100%),
    linear-gradient(180deg, rgba(224, 242, 254, 0.16) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(246, 248, 253, 0.42) 100%);
}

.hero-cosmos.is-day-hero .cosmos-quote {
  color: #0f172a;
  text-shadow: 0 2px 18px rgba(255, 255, 255, 0.85);
}

.hero-cosmos.is-day-hero .cosmos-sub {
  color: #334155;
  font-weight: 500;
  text-shadow: 0 1px 12px rgba(255, 255, 255, 0.9);
}

.cosmos-center {
  position: relative;
  z-index: 3;
  text-align: center;
  padding: 0 1.5rem 3.8rem;
  max-width: 1140px;
}

.cosmos-quote {
  margin: 0;
  font-size: clamp(1.06rem, 2.2vw, 1.92rem);
  font-weight: 700;
  line-height: 1.4;
  color: #f8fafc;
  letter-spacing: 0.005em;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.55);
  min-height: 1.45em;
}

@media (min-width: 820px) {
  .cosmos-quote {
    white-space: nowrap;
  }
}

.quote-cursor {
  display: inline-block;
  margin-left: 0.12em;
  color: var(--accent);
  animation: blinkCursor 1s steps(1) infinite;
}

@keyframes blinkCursor {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.cosmos-sub {
  margin: 0.9rem auto 0;
  max-width: 36rem;
  font-size: 0.98rem;
  color: rgba(226, 232, 240, 0.78);
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
}

/* 底部多层半透明波浪 */
.cosmos-waves {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  width: 100%;
  height: clamp(54px, 8vw, 108px);
  z-index: 4;
  pointer-events: none;
}

.wave-back {
  fill: color-mix(in srgb, var(--body-base-1) 36%, transparent);
}

.wave-mid {
  fill: color-mix(in srgb, var(--body-base-1) 66%, transparent);
}

.wave-front {
  fill: var(--body-base-1);
}

/* ---------- 2. 主体双栏容器 (73% / 24% 呼吸间距) ---------- */
.cosmos-main {
  position: relative;
  z-index: 5;
  width: min(1220px, calc(100% - 2rem));
  margin: -1.1rem auto 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 292px;
  gap: 1.65rem;
  align-items: start;
}

.cosmos-feed {
  display: grid;
  gap: 1.15rem;
  min-width: 0;
}

/* ---------- 精选项目轮播 Banner ---------- */
.featured-carousel {
  position: relative;
  height: clamp(230px, 28vw, 326px);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #0b1220;
  box-shadow: var(--shadow-lg);
}

.carousel-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.55s ease, transform 0.65s ease;
  transform: scale(1.02);
}

.carousel-slide.active {
  opacity: 1;
  pointer-events: auto;
  transform: scale(1);
}

.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carousel-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.52) 55%, rgba(9, 13, 22, 0.92) 100%),
    linear-gradient(90deg, rgba(9, 13, 22, 0.72) 0%, rgba(9, 13, 22, 0.12) 65%);
}

.carousel-content {
  position: absolute;
  left: 1.6rem;
  right: 1.6rem;
  bottom: 1.45rem;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.42rem;
}

.carousel-badge {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  padding: 0.2rem 0.62rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(8px);
}

.carousel-content h2 {
  margin: 0;
  font-size: clamp(1.2rem, 2.2vw, 1.62rem);
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
}

.carousel-content p {
  margin: 0;
  font-size: 0.88rem;
  color: rgba(226, 232, 240, 0.86);
  max-width: 38rem;
}

.carousel-cta {
  margin-top: 0.3rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 1.05rem;
  border-radius: 999px;
  background: var(--accent-grad);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 650;
  text-decoration: none;
  box-shadow: 0 6px 18px -6px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.carousel-cta:hover {
  color: #ffffff;
  transform: translateY(-1px);
  opacity: 0.94;
}

.carousel-dots {
  position: absolute;
  right: 1.4rem;
  bottom: 1.4rem;
  display: flex;
  gap: 0.4rem;
  z-index: 4;
}

.carousel-dot {
  width: 18px;
  height: 5px;
  border: none;
  border-radius: 999px;
  padding: 0;
  background: rgba(255, 255, 255, 0.36);
  transition: width 0.28s ease, background 0.28s ease;
}

.carousel-dot.active {
  width: 32px;
  background: var(--accent);
}

/* ---------- 斜切全出血 · 左右交替文章卡片 ---------- */
.offline-tip {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.65rem 0.95rem;
  border-radius: 14px;
  border: 1px dashed var(--accent-ring);
  background: var(--accent-soft);
  color: var(--ink);
  font-size: 0.82rem;
  line-height: 1.5;
}

.offline-badge {
  flex-shrink: 0;
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  background: var(--accent-grad);
  color: #fff;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.feed-state {
  text-align: center;
  padding: 2.5rem 1.25rem;
}

.diag-stream {
  display: grid;
  gap: 1.1rem;
}

.diag-card {
  position: relative;
  height: 238px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #141a29;
  box-shadow: var(--shadow);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.diag-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-ring);
  box-shadow: var(--shadow-lg);
}

.diag-cover {
  position: absolute;
  inset: 0;
  background: var(--cover-bg);
  overflow: hidden;
  transition: transform 0.55s ease;
}

.diag-cover-img {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 48%;
  height: 100%;
  object-fit: cover;
  object-position: left center;
  display: block;
}

.diag-card.reverse .diag-cover-img {
  left: auto;
  right: 0;
  object-position: right center;
}

.diag-cover.has-img::before {
  display: none !important;
}

.hot-banner-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.hot-banner-card:hover .hot-banner-img {
  transform: scale(1.06);
}

.diag-card:hover .diag-cover {
  transform: scale(1.04);
}

.diag-cover.pattern-1::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.24) 1.3px, transparent 1.3px);
  background-size: 18px 18px;
  opacity: 0.42;
}

.diag-cover.pattern-2::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.14) 1px, transparent 1px);
  background-size: 28px 28px;
  opacity: 0.36;
}

.cover-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.cover-orb-1 {
  width: 220px;
  height: 220px;
  top: -70px;
  left: -40px;
  background: var(--cover-orb-1);
}

.cover-orb-2 {
  width: 180px;
  height: 180px;
  bottom: -60px;
  right: 18%;
  background: var(--cover-orb-2);
}

.cover-glyph {
  position: absolute;
  left: 12%;
  top: 50%;
  transform: translateY(-52%);
  font-size: 6.4rem;
  font-weight: 850;
  line-height: 1;
  color: rgba(255, 255, 255, 0.26);
  text-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
  pointer-events: none;
}

.diag-card.reverse .cover-glyph {
  left: auto;
  right: 12%;
}

.cover-tag {
  position: absolute;
  left: 1.15rem;
  bottom: 1.1rem;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #fff;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.34);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.24);
}

.diag-card.reverse .cover-tag {
  left: auto;
  right: 1.15rem;
}

/* 斜切文字遮罩面板 */
.diag-text-panel {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.55rem 2rem 1.35rem 42%;
  background: linear-gradient(105deg, rgba(15, 23, 42, 0.86) 0%, rgba(15, 23, 42, 0.92) 100%);
  clip-path: polygon(36% 0, 100% 0, 100% 100%, 30% 100%);
  backdrop-filter: blur(10px);
  color: #f8fafc;
}

.diag-card.reverse .diag-text-panel {
  padding: 1.55rem 42% 1.35rem 2rem;
  clip-path: polygon(0 0, 70% 0, 64% 100%, 0 100%);
}

.diag-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  min-height: 1.3rem;
}

.pin-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.58rem;
  border-radius: 7px;
  font-size: 0.7rem;
  font-weight: 700;
  color: #ffffff;
  background: var(--accent-grad);
}

.pin-badge.ghost {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.pin-badge.muted {
  background: rgba(148, 163, 184, 0.26);
}

.diag-title {
  margin: 0.25rem 0 0;
  font-size: 1.32rem;
  font-weight: 750;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.diag-title a {
  position: relative;
  z-index: 4;
  color: #ffffff;
  text-decoration: none;
}

.diag-title a:hover {
  color: var(--accent);
}

.diag-repost {
  position: relative;
  z-index: 4;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  font-size: 0.76rem;
  color: rgba(226, 232, 240, 0.8);
  text-decoration: none;
}

.diag-excerpt {
  margin: 0.35rem 0 auto;
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(203, 213, 225, 0.86);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.diag-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: rgba(203, 213, 225, 0.76);
  padding-top: 0.45rem;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
}

.meta-item svg {
  width: 0.88rem;
  height: 0.88rem;
  opacity: 0.85;
}

.meta-sep {
  opacity: 0.35;
}

.meta-author {
  position: relative;
  z-index: 4;
  margin-left: auto;
  color: rgba(248, 250, 252, 0.85);
  text-decoration: none;
  font-weight: 600;
}

.meta-author:hover {
  color: var(--accent);
}

.diag-cover-link {
  position: absolute;
  inset: 0;
  z-index: 3;
}

/* ---------- 3. 右侧粘性精品侧边栏 ---------- */
.cosmos-sidebar {
  position: sticky;
  top: 76px;
  display: grid;
  gap: 1rem;
}

.side-card {
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px);
  padding: 1.15rem;
  overflow: hidden;
}

/* 博主名片 */
.author-card {
  text-align: center;
  padding-top: 0;
}

.author-banner {
  position: relative;
  margin: 0 -1.15rem;
  height: 102px;
  background: var(--accent-grad);
  overflow: hidden;
}

.author-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.35), transparent 45%),
    radial-gradient(circle at 80% 10%, rgba(255, 255, 255, 0.24), transparent 50%);
}

.banner-wave {
  position: absolute;
  left: -10%;
  right: -10%;
  bottom: -18px;
  height: 36px;
  border-radius: 50%;
  background: var(--surface-solid);
  opacity: 0.92;
}

.author-avatar-ring {
  position: relative;
  z-index: 2;
  width: 78px;
  height: 78px;
  margin: -40px auto 0.65rem;
  padding: 4px;
  border-radius: 50%;
  background: var(--surface-solid);
  box-shadow: var(--shadow-lg);
}

.author-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: block;
}

.author-name {
  margin: 0;
  font-size: 1.18rem;
  font-weight: 800;
}

.author-role {
  margin: 0.18rem 0 0;
  font-size: 0.78rem;
  color: var(--accent);
  font-weight: 600;
}

.author-bio {
  margin: 0.55rem 0 0.85rem;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--muted);
}

.social-divider {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.75rem;
  font-size: 0.72rem;
  color: var(--muted);
}

.social-divider::before,
.social-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

.author-socials {
  display: flex;
  justify-content: center;
  gap: 0.55rem;
}

.social-btn {
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  background: var(--chip-bg);
  color: var(--ink);
  padding: 0;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.social-btn svg {
  width: 1.05rem;
  height: 1.05rem;
}

.social-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}

.social-btn.primary {
  background: var(--accent-grad);
  border-color: transparent;
  color: #fff;
}

/* 站点概况跳动数 */
.side-heading-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.side-heading {
  margin: 0 0 0.75rem;
  font-size: 0.94rem;
  font-weight: 750;
}

.side-heading-row .side-heading {
  margin-bottom: 0;
}

.side-more {
  font-size: 0.75rem;
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
}

.big-stat-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  padding: 0.35rem 0 0.85rem;
}

.big-clock {
  width: 48px;
  height: 48px;
  color: var(--accent);
}

.big-num-wrap {
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
}

.big-num {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
  color: var(--accent);
}

.big-unit {
  font-size: 0.82rem;
  color: var(--muted);
  font-weight: 600;
}

.mini-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.45rem;
}

.mini-stat-box {
  padding: 0.48rem 0.3rem;
  border-radius: 10px;
  background: var(--stat-bg);
  border: 1px solid var(--line);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
}

.mini-stat-box strong {
  font-size: 0.96rem;
  color: var(--ink);
}

.mini-stat-box span {
  font-size: 0.7rem;
  color: var(--muted);
}

/* 热门文章全出血横卡 */
.hot-cards {
  display: grid;
  gap: 0.65rem;
}

.hot-banner-card {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 76px;
  padding: 0.65rem 0.8rem;
  border-radius: 13px;
  overflow: hidden;
  background: var(--cover-bg);
  text-decoration: none;
  color: #ffffff;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.hot-banner-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
  color: #ffffff;
}

.hot-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.12) 0%, rgba(15, 23, 42, 0.8) 100%);
}

.hot-badge {
  position: absolute;
  top: 0.48rem;
  left: 0.55rem;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  border-radius: 6px;
  display: grid;
  place-items: center;
  font-size: 0.7rem;
  font-weight: 800;
  color: #fff;
  background: #3b82f6;
  z-index: 1;
}

.hot-badge.rank-2 { background: #8b5cf6; }
.hot-badge.rank-3 { background: #0ea5e9; }
.hot-badge.rank-4 { background: #10b981; }

.hot-banner-title {
  position: relative;
  z-index: 1;
  font-size: 0.84rem;
  font-weight: 650;
  line-height: 1.38;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 技术栈云 */
.tech-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.24rem 0.58rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--ink);
  border: 1px solid var(--line);
  background: var(--chip-bg);
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.tech-pill:hover {
  transform: translateY(-1px);
  border-color: var(--tc, var(--accent));
  color: var(--ink);
}

.tech-pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tc, var(--accent));
}

/* 快捷链接 */
.quick-links {
  display: grid;
  gap: 0.42rem;
}

.quick-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.52rem 0.75rem;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--surface-solid) 62%, transparent);
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink);
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.quick-link:hover {
  border-color: var(--accent-ring);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateX(3px);
}

/* ---------- 响应式 ---------- */
@media (max-width: 980px) {
  .cosmos-main {
    grid-template-columns: 1fr;
    margin-top: -0.6rem;
  }
  .cosmos-sidebar {
    position: static;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  }
}

@media (max-width: 760px) {
  .hero-cosmos {
    height: 360px;
  }
  .cosmos-center {
    padding-bottom: 2.4rem;
  }
  .cosmos-main {
    width: min(100% - 1.1rem, 920px);
    gap: 1.1rem;
  }
  .featured-carousel {
    height: 220px;
    border-radius: 16px;
  }
  .carousel-content {
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
  .diag-card {
    height: auto;
    min-height: 210px;
  }
  .diag-cover-img,
  .diag-card.reverse .diag-cover-img {
    width: 100%;
    left: 0;
    right: 0;
    object-position: center;
  }
  .diag-text-panel,
  .diag-card.reverse .diag-text-panel {
    position: relative;
    padding: 1.25rem;
    clip-path: none;
    background: linear-gradient(180deg, rgba(15, 23, 42, 0.56) 0%, rgba(15, 23, 42, 0.92) 100%);
  }
  .cover-glyph {
    left: auto;
    right: 1rem;
    top: 0.75rem;
    transform: none;
    font-size: 3.4rem;
  }
  .cover-tag {
    display: none;
  }
  .cosmos-sidebar {
    grid-template-columns: 1fr;
  }
}
</style>
