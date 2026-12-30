<template>
  <div class="site-search">
    <button
      type="button"
      class="cmd-trigger"
      :aria-label="t('search.title')"
      :title="`${t('search.title')} (Ctrl+K)`"
      @click="openPalette"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9" />
        <path d="M16.2 16.2 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      </svg>
      <span class="cmd-trigger-text">{{ t('search.placeholderShort') }}</span>
      <kbd class="cmd-kbd mono">Ctrl K</kbd>
    </button>

    <Teleport to="body">
      <Transition name="cmd-fade">
        <div
          v-if="open"
          class="cmd-mask"
          role="presentation"
          @click="close"
        >
          <div
            class="cmd-dialog"
            role="dialog"
            aria-modal="true"
            :aria-label="t('search.title')"
            @click.stop
          >
            <div class="cmd-head">
              <svg class="cmd-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9" />
                <path d="M16.2 16.2 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
              </svg>
              <input
                ref="inputRef"
                v-model="query"
                type="search"
                autocomplete="off"
                enterkeyhint="search"
                :placeholder="isEn ? 'Search posts, users, or jump to a page…' : '搜索文章、用户，或快速跳转页面…'"
                @input="onInput"
                @keydown.down.prevent="moveActive(1)"
                @keydown.up.prevent="moveActive(-1)"
                @keydown.enter.prevent="activateCurrent"
                @keydown.escape.prevent="close"
              />
              <button type="button" class="cmd-esc mono" @click="close">ESC</button>
            </div>

            <div class="cmd-body">
              <!-- 页面快捷跳转（空输入或匹配页面时展示） -->
              <div v-if="filteredPages.length" class="cmd-group">
                <p class="cmd-label">{{ isEn ? 'Quick Pages' : '页面直达' }}</p>
                <button
                  v-for="(item, idx) in filteredPages"
                  :key="item.id"
                  type="button"
                  class="cmd-item"
                  :class="{ active: activeIndex === pageFlatIndex(idx) }"
                  @mouseenter="activeIndex = pageFlatIndex(idx)"
                  @click="goItem(item)"
                >
                  <span class="cmd-item-icon" aria-hidden="true">{{ item.icon }}</span>
                  <span class="cmd-item-text">
                    <strong v-html="highlight(item.title)"></strong>
                    <span class="cmd-item-sub">{{ item.desc }}</span>
                  </span>
                  <span class="cmd-item-enter mono">↵</span>
                </button>
              </div>

              <!-- 远程搜索态 -->
              <p v-if="loading" class="cmd-status">{{ t('search.searching') }}</p>
              <p v-else-if="error" class="cmd-status error">{{ error }}</p>

              <!-- 匹配的用户 -->
              <div v-if="users.length" class="cmd-group">
                <p class="cmd-label">{{ t('search.usersTitle', { count: users.length }) }}</p>
                <button
                  v-for="(u, idx) in users"
                  :key="u.id"
                  type="button"
                  class="cmd-item"
                  :class="{ active: activeIndex === userFlatIndex(idx) }"
                  @mouseenter="activeIndex = userFlatIndex(idx)"
                  @click="goUser(u)"
                >
                  <span class="cmd-avatar" aria-hidden="true">
                    <img v-if="u.avatarUrl" :src="u.avatarUrl" alt="" />
                    <template v-else>{{ u.username.slice(0, 1).toUpperCase() }}</template>
                  </span>
                  <span class="cmd-item-text">
                    <strong v-html="highlight(u.username)"></strong>
                    <span class="cmd-item-sub">@{{ u.username }}</span>
                  </span>
                  <span class="cmd-item-enter mono">↵</span>
                </button>
              </div>

              <!-- 匹配的文章 -->
              <div v-if="posts.length" class="cmd-group">
                <p class="cmd-label">{{ t('search.postsTitle', { count: posts.length }) }}</p>
                <button
                  v-for="(p, idx) in posts"
                  :key="p.id"
                  type="button"
                  class="cmd-item"
                  :class="{ active: activeIndex === postFlatIndex(idx) }"
                  @mouseenter="activeIndex = postFlatIndex(idx)"
                  @click="goPost(p)"
                >
                  <span class="cmd-item-icon" aria-hidden="true">📄</span>
                  <span class="cmd-item-text">
                    <strong v-html="highlight(p.title)"></strong>
                    <span v-if="p.excerpt" class="cmd-item-sub" v-html="highlight(p.excerpt)"></span>
                  </span>
                  <span class="cmd-item-enter mono">↵</span>
                </button>
              </div>

              <p
                v-if="query.trim() && !loading && !error && searched && !flatItems.length"
                class="cmd-status"
              >
                {{ t('search.empty', { q: activeQuery }) }}
              </p>
            </div>

            <footer class="cmd-foot">
              <span><kbd>↑↓</kbd> {{ isEn ? 'Navigate' : '切换' }}</span>
              <span><kbd>↵</kbd> {{ isEn ? 'Open' : '打开' }}</span>
              <span><kbd>Esc</kbd> {{ isEn ? 'Close' : '关闭' }}</span>
              <span class="cmd-foot-tip">{{ isEn ? 'Press Ctrl+K anywhere' : '任意页面按 Ctrl+K 唤起' }}</span>
            </footer>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getStoredUser, searchSite } from '../api'
import { useLocale } from '../composables/useLocale.js'

const { t, isEn } = useLocale()
const route = useRoute()
const router = useRouter()

const inputRef = ref(null)
const query = ref('')
const open = ref(false)
const loading = ref(false)
const searched = ref(false)
const error = ref('')
const activeQuery = ref('')
const posts = ref([])
const users = ref([])
const activeIndex = ref(0)

let debounceTimer = 0
let requestSeq = 0

const quickPages = computed(() => {
  const me = getStoredUser()
  const base = [
    { id: 'home', icon: '🏠', title: t('nav.posts'), desc: isEn.value ? 'Cosmos hero & article stream' : '首页星空与文章流', to: '/' },
    { id: 'about', icon: '🚀', title: t('nav.about'), desc: isEn.value ? '3D Twin · GBS v1.0 · MTS & milestones' : '作品集：3D 全栈 · GBS · MTS 与研发里程碑', to: '/about' },
    { id: 'tools', icon: '🧰', title: t('nav.tools'), desc: isEn.value ? '11 local developer utilities' : '11 款纯本地开发者工具箱', to: '/tools' },
    { id: 'chat', icon: '✨', title: t('nav.chat'), desc: isEn.value ? 'OpenAI-compatible & local Cursor AI' : 'AI 对话工作台（支持本机 Cursor Relay）', to: '/chat' },
    { id: 'messages', icon: '💬', title: t('nav.messages'), desc: isEn.value ? 'Direct messages' : '互关好友一对一私信', to: '/messages' },
    { id: 'me', icon: '👤', title: t('nav.me'), desc: isEn.value ? 'Account & sign in' : '登录 / 注册 / 个人入口', to: '/me' },
    { id: 'admin', icon: '✍️', title: t('nav.admin'), desc: isEn.value ? 'Write posts & manage studio' : '写文章、管理内容与账号设置', to: '/admin' },
  ]
  if (me?.username) {
    base.splice(5, 0,
      { id: 'profile', icon: '🌟', title: t('nav.myProfile'), desc: `@${me.username}`, to: { name: 'user', params: { username: me.username } } },
      { id: 'library', icon: '🔖', title: t('nav.library'), desc: isEn.value ? 'Liked & saved posts' : '赞过与收藏的文章', to: { name: 'user-library', params: { username: me.username } } },
      { id: 'dash', icon: '📊', title: t('dash.open'), desc: isEn.value ? 'Analytics & heatmap' : '热度、趋势与发文热力图', to: { name: 'user-dashboard', params: { username: me.username } } },
    )
  }
  return base
})

const filteredPages = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return quickPages.value
  return quickPages.value.filter(
    (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.id.includes(q),
  )
})

const flatItems = computed(() => [
  ...filteredPages.value.map((data) => ({ kind: 'page', data })),
  ...users.value.map((data) => ({ kind: 'user', data })),
  ...posts.value.map((data) => ({ kind: 'post', data })),
])

function pageFlatIndex(idx) { return idx }
function userFlatIndex(idx) { return filteredPages.value.length + idx }
function postFlatIndex(idx) { return filteredPages.value.length + users.value.length + idx }

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function highlight(text) {
  const safe = escapeHtml(text)
  const q = query.value.trim()
  if (!q) return safe
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark class="cmd-mark">$1</mark>')
}

async function openPalette() {
  open.value = true
  activeIndex.value = 0
  await nextTick()
  inputRef.value?.focus()
}

function close() {
  open.value = false
}

function moveActive(delta) {
  const len = flatItems.value.length
  if (!len) return
  activeIndex.value = (activeIndex.value + delta + len) % len
}

function activateCurrent() {
  const item = flatItems.value[activeIndex.value]
  if (!item) return
  if (item.kind === 'page') goItem(item.data)
  else if (item.kind === 'user') goUser(item.data)
  else if (item.kind === 'post') goPost(item.data)
}

function goItem(item) {
  close()
  router.push(item.to)
}

function goUser(u) {
  close()
  router.push({ name: 'user', params: { username: u.username } })
}

function goPost(p) {
  close()
  router.push({ name: 'post', params: { slug: p.slug } })
}

async function runSearch(raw) {
  const q = String(raw || '').trim()
  activeQuery.value = q
  error.value = ''
  activeIndex.value = 0
  if (!q) {
    posts.value = []
    users.value = []
    searched.value = false
    loading.value = false
    return
  }
  const seq = ++requestSeq
  loading.value = true
  try {
    const data = await searchSite(q, 10)
    if (seq !== requestSeq) return
    posts.value = data.posts || []
    users.value = data.users || []
    searched.value = true
  } catch (err) {
    if (seq !== requestSeq) return
    error.value = err.message || t('search.failed')
    posts.value = []
    users.value = []
    searched.value = true
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function onInput() {
  activeIndex.value = 0
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    runSearch(query.value)
  }, 240)
}

function onGlobalKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (open.value) close()
    else openPalette()
  } else if (e.key === 'Escape' && open.value) {
    close()
  }
}

watch(open, (val) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = val ? 'hidden' : ''
  }
})

watch(() => route.fullPath, () => close())

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  clearTimeout(debounceTimer)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.cmd-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 2.2rem;
  padding: 0 0.65rem 0 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-size: 0.82rem;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.cmd-trigger:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.cmd-trigger svg {
  width: 0.98rem;
  height: 0.98rem;
  flex-shrink: 0;
}

.cmd-trigger-text {
  white-space: nowrap;
}

.cmd-kbd {
  font-size: 0.66rem;
  padding: 0.1rem 0.36rem;
  border-radius: 6px;
  background: color-mix(in srgb, var(--ink) 7%, transparent);
  color: var(--muted);
  border: 1px solid var(--line);
}

/* 首页 / 关于我 透明顶栏适配 */
:global(.site-header.over-hero) .cmd-trigger {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.24);
  color: #f8fafc;
  backdrop-filter: blur(8px);
}

:global(.site-header.over-hero) .cmd-kbd {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.24);
  color: rgba(248, 250, 252, 0.9);
}

/* 弹窗主体 */
.cmd-mask {
  position: fixed;
  inset: 0;
  z-index: 140;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(3rem, 11vh, 6.5rem) 1rem 2rem;
  background: rgba(9, 13, 22, 0.56);
  backdrop-filter: blur(8px);
}

.cmd-dialog {
  width: min(620px, 100%);
  max-height: min(74vh, 560px);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  border: 1px solid var(--line-strong);
  background: var(--surface-solid);
  color: var(--ink);
  box-shadow: 0 32px 72px -18px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}

.cmd-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.95rem 1.1rem;
  border-bottom: 1px solid var(--line);
}

.cmd-search-icon {
  width: 1.2rem;
  height: 1.2rem;
  color: var(--accent);
  flex-shrink: 0;
}

.cmd-head input {
  flex: 1;
  border: none !important;
  box-shadow: none !important;
  background: transparent !important;
  padding: 0.2rem 0 !important;
  font-size: 1rem;
  color: var(--ink);
}

.cmd-esc {
  flex-shrink: 0;
  border: 1px solid var(--line);
  background: var(--chip-bg);
  color: var(--muted);
  font-size: 0.68rem;
  font-weight: 700;
  padding: 0.22rem 0.5rem;
  border-radius: 7px;
}

.cmd-body {
  flex: 1;
  overflow-y: auto;
  padding: 0.7rem;
  display: grid;
  gap: 0.75rem;
}

.cmd-group {
  display: grid;
  gap: 0.22rem;
}

.cmd-label {
  margin: 0.1rem 0.55rem 0.25rem;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.cmd-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.72rem;
  padding: 0.58rem 0.72rem;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink);
  text-align: left;
  transition: background 0.14s ease, border-color 0.14s ease;
}

.cmd-item.active {
  background: var(--accent-soft);
  border-color: var(--accent-ring);
}

.cmd-item-icon,
.cmd-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 10px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--ink) 5.5%, transparent);
  font-size: 0.96rem;
  overflow: hidden;
}

.cmd-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cmd-item-text {
  min-width: 0;
  flex: 1;
  display: grid;
  gap: 0.08rem;
}

.cmd-item-text strong {
  font-size: 0.9rem;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cmd-item-sub {
  font-size: 0.76rem;
  color: var(--muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cmd-item-enter {
  font-size: 0.78rem;
  color: var(--accent);
  opacity: 0;
  transition: opacity 0.14s ease;
}

.cmd-item.active .cmd-item-enter {
  opacity: 1;
}

:deep(.cmd-mark) {
  background: var(--accent-soft);
  color: var(--accent);
  border-radius: 4px;
  padding: 0 2px;
  font-weight: 700;
}

.cmd-status {
  margin: 0.75rem;
  text-align: center;
  font-size: 0.88rem;
  color: var(--muted);
}

.cmd-status.error {
  color: var(--danger);
}

.cmd-foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 0.6rem 1.05rem;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--ink) 3%, transparent);
  font-size: 0.72rem;
  color: var(--muted);
}

.cmd-foot kbd {
  padding: 0.08rem 0.34rem;
  border-radius: 5px;
  border: 1px solid var(--line-strong);
  background: var(--surface-solid);
  font-family: ui-monospace, Consolas, monospace;
  font-size: 0.68rem;
}

.cmd-foot-tip {
  margin-left: auto;
  opacity: 0.8;
}

.cmd-fade-enter-active,
.cmd-fade-leave-active {
  transition: opacity 0.18s ease;
}

.cmd-fade-enter-active .cmd-dialog,
.cmd-fade-leave-active .cmd-dialog {
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease;
}

.cmd-fade-enter-from,
.cmd-fade-leave-to {
  opacity: 0;
}

.cmd-fade-enter-from .cmd-dialog,
.cmd-fade-leave-to .cmd-dialog {
  transform: translateY(-10px) scale(0.97);
  opacity: 0;
}

@media (max-width: 900px) {
  .cmd-trigger-text,
  .cmd-kbd {
    display: none;
  }
  .cmd-trigger {
    width: 2.2rem;
    padding: 0;
    justify-content: center;
  }
}
</style>
