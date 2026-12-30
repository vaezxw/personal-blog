<template>
  <div v-if="post" class="reading-progress" :style="{ width: `${readProgress}%` }" aria-hidden="true"></div>
  <article class="article article-with-toc" v-if="post" :class="{ 'toc-open': tocOpen && tocTree.length }">
    <div
      class="article-layout"
      :class="{ 'has-toc': tocTree.length }"
    >
      <div class="article-main">
    <header class="post-header post-hero-card">
      <div class="post-hero-wave" aria-hidden="true"></div>
      <div class="post-hero-body">
        <RouterLink
          v-if="post.authorUsername"
          class="person-chip"
          :to="{ name: 'user', params: { username: post.authorUsername } }"
        >
          <span class="person-avatar" aria-hidden="true">
            <img v-if="post.authorAvatarUrl" :src="post.authorAvatarUrl" alt="" />
            <template v-else>{{ authorLetter }}</template>
          </span>
          <span class="person-text">
            <strong class="person-name">{{ post.authorUsername }}</strong>
            <time class="person-sub" :datetime="post.createdAt">{{ formatDate(post.createdAt) }}</time>
          </span>
        </RouterLink>
        <p v-else class="eyebrow">
          <time :datetime="post.createdAt">{{ formatDate(post.createdAt) }}</time>
        </p>
        <h1>
          {{ post.title }}
          <span v-if="post.repostOf" class="vis-badge">{{ t('post.repostBadge') }}</span>
          <span v-if="post.visibility === 'friends'" class="vis-badge">{{ t('post.badgeFriends') }}</span>
          <span v-else-if="post.visibility === 'private'" class="vis-badge private">{{ t('post.badgePrivate') }}</span>
        </h1>
        <p v-if="post.excerpt" class="post-summary-box">{{ post.excerpt }}</p>
      </div>
    </header>

    <div id="likes" class="engage-bar" :class="{ flash: highlightTarget === 'likes' }">
      <div class="engage-meta">
        <span class="engage-stat muted">{{ t('post.views', { count: post.viewCount || 0 }) }}</span>
        <span class="engage-stat muted">{{ t('post.commentsCount', { count: post.commentCount || comments.length || 0 }) }}</span>
      </div>
      <div class="engage-actions">
        <button
          type="button"
          class="like-btn"
          :class="{ active: post.likedByMe, busy: likeBusy }"
          :disabled="likeBusy || dislikeBusy"
          @click="onLike"
        >
          <span aria-hidden="true">{{ post.likedByMe ? '♥' : '♡' }}</span>
          {{ t('post.likes', { count: post.likeCount || 0 }) }}
        </button>
        <button
          type="button"
          class="like-btn dislike-btn"
          :class="{ active: post.dislikedByMe, busy: dislikeBusy }"
          :disabled="dislikeBusy || likeBusy"
          @click="onDislike"
        >
          <span aria-hidden="true">{{ post.dislikedByMe ? '▼' : '▽' }}</span>
          {{ t('post.dislikes', { count: post.dislikeCount || 0 }) }}
        </button>
        <button
          type="button"
          class="like-btn favorite-btn"
          :class="{ active: post.favoritedByMe, busy: favoriteBusy }"
          :disabled="favoriteBusy"
          @click="onFavorite"
        >
          <span aria-hidden="true">{{ post.favoritedByMe ? '★' : '☆' }}</span>
          {{ t('post.favorites', { count: post.favoriteCount || 0 }) }}
        </button>
        <button
          v-if="canRepost"
          type="button"
          class="share-btn repost-trigger"
          @click="goRepost"
        >
          {{ t('post.repostAction') }}
        </button>
        <div class="share-wrap" ref="shareWrapRef">
          <button
            type="button"
            class="share-btn share-trigger"
            :aria-expanded="shareOpen"
            :aria-controls="'share-panel'"
            @click.stop="toggleShare"
          >
            {{ t('share.open') }}
          </button>
          <div
            v-if="shareOpen"
            id="share-panel"
            class="share-panel geek-surface"
            role="dialog"
            :aria-label="t('share.open')"
            @click.stop
          >
            <p class="share-panel-title">{{ t('share.panelTitle') }}</p>
            <div class="share-actions">
              <button type="button" class="share-action" @click="onCopyLink">
                <span class="share-ico" aria-hidden="true">⧉</span>
                {{ t('share.copy') }}
              </button>
              <button type="button" class="share-action" @click="onShareWeibo">
                <span class="share-ico" aria-hidden="true">微</span>
                {{ t('share.weibo') }}
              </button>
              <button type="button" class="share-action" @click="onShareX">
                <span class="share-ico" aria-hidden="true">𝕏</span>
                {{ t('share.x') }}
              </button>
              <button type="button" class="share-action" @click.stop="openDmShare">
                <span class="share-ico" aria-hidden="true">✉</span>
                {{ t('share.dm') }}
              </button>
              <button
                v-if="nativeShareAvailable"
                type="button"
                class="share-action"
                @click="onSystemShare"
              >
                <span class="share-ico" aria-hidden="true">↑</span>
                {{ t('share.system') }}
              </button>
            </div>
            <div class="share-qr">
              <img :src="shareQrSrc" :alt="t('share.qrAlt')" width="132" height="132" />
              <p class="muted">{{ t('share.qrHint') }}</p>
            </div>
            <p v-if="shareHint" class="share-feedback" :class="{ ok: shareOk }">{{ shareHint }}</p>
          </div>
        </div>
      </div>
      <p v-if="likeHint" class="muted like-hint">
        <RouterLink to="/me">{{ t('post.login') }}</RouterLink>{{ t('post.loginToLike') }}
      </p>
      <p v-else-if="dislikeHint" class="muted like-hint">
        <RouterLink to="/me">{{ t('post.login') }}</RouterLink>{{ t('post.loginToDislike') }}
      </p>
      <p v-else-if="favoriteHint" class="muted like-hint">
        <RouterLink to="/me">{{ t('post.login') }}</RouterLink>{{ t('post.loginToFavorite') }}
      </p>
      <p v-else-if="repostHint" class="muted like-hint">
        <RouterLink :to="repostLoginTo">{{ t('post.login') }}</RouterLink>{{ t('post.loginToRepost') }}
      </p>
      <p v-else-if="engageHint" class="muted like-hint" :class="{ ok: engageHintOk }">{{ engageHint }}</p>
    </div>

    <Teleport to="body">
      <div
        v-if="dmShareOpen"
        class="dm-share-mask"
        @click.self="dmShareOpen = false"
      >
        <div
          class="dm-share-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="t('share.dmTitle')"
        >
          <div class="dm-share-head">
            <div>
              <strong>{{ t('share.dmTitle') }}</strong>
              <p class="muted dm-share-sub">{{ t('share.dmHint') }}</p>
            </div>
            <button type="button" class="dm-share-close" :aria-label="t('share.dmClose')" @click="dmShareOpen = false">
              ×
            </button>
          </div>

          <div v-if="post" class="dm-share-preview">
            <span class="dm-share-preview-label">{{ t('share.dmPreview') }}</span>
            <strong>{{ post.title }}</strong>
            <span v-if="post.authorUsername" class="muted">@{{ post.authorUsername }}</span>
          </div>

          <div class="dm-share-body">
            <p v-if="dmShareLoading" class="muted dm-share-status">{{ t('post.loading') }}</p>
            <template v-else>
              <p v-if="dmNeedLogin" class="error dm-share-status">
                <RouterLink to="/me">{{ t('post.login') }}</RouterLink>
                {{ t('share.dmNeedLoginSuffix') }}
              </p>
              <p v-else-if="!(dmFriends || []).length" class="muted dm-share-status">
                {{ t('share.dmEmpty') }}
              </p>
              <ul v-else class="dm-friend-list">
                <li v-for="f in dmFriends" :key="f.id">
                  <label class="dm-friend" :class="{ on: dmSelected.includes(f.username) }">
                    <input v-model="dmSelected" type="checkbox" :value="f.username" />
                    <span class="dm-friend-avatar" aria-hidden="true">
                      <img v-if="f.avatarUrl" :src="f.avatarUrl" alt="" />
                      <template v-else>{{ (f.username || '?').slice(0, 1).toUpperCase() }}</template>
                    </span>
                    <span class="dm-friend-name">{{ f.username }}</span>
                    <span class="dm-friend-check" aria-hidden="true">✓</span>
                  </label>
                </li>
              </ul>
            </template>
          </div>

          <label v-if="!dmNeedLogin && !dmShareLoading" class="dm-note">
            <span>{{ t('share.dmNote') }}</span>
            <input
              v-model="dmNote"
              type="text"
              maxlength="200"
              :placeholder="t('share.dmNotePlaceholder')"
            />
          </label>

          <p v-if="dmShareError" class="error">{{ dmShareError }}</p>

          <div class="dm-share-actions">
            <button
              v-if="!dmNeedLogin"
              type="button"
              class="btn dm-share-send"
              :disabled="dmShareBusy || dmShareLoading || !(dmSelected || []).length"
              @click="sendDmShare"
            >
              {{
                dmShareBusy
                  ? t('share.dmSending')
                  : (dmSelected || []).length
                    ? t('share.dmSendCount', { count: dmSelected.length })
                    : t('share.dmSend')
              }}
            </button>
            <RouterLink v-else class="btn dm-share-send" to="/me">{{ t('post.login') }}</RouterLink>
          </div>
        </div>
      </div>
    </Teleport>

    <div ref="proseEl" class="prose" v-html="renderedHtml"></div>

    <RouterLink
      v-if="post.repostOf"
      class="repost-card"
      :to="{ name: 'post', params: { slug: post.repostOf.slug } }"
    >
      <span class="repost-label">{{ t('post.repostSource') }}</span>
      <strong>{{ post.repostOf.title }}</strong>
      <span class="muted">
        @{{ post.repostOf.authorUsername }}
        <template v-if="post.repostOf.excerpt"> · {{ post.repostOf.excerpt }}</template>
      </span>
    </RouterLink>

    <section
      v-if="post.attachments?.length"
      class="attachments panel"
      aria-label="attachments"
    >
      <h2>{{ t('post.attachments') }}</h2>
      <ul class="attachment-list">
        <li v-for="file in post.attachments" :key="file.id || file.key">
          <div class="attachment-meta">
            <strong>{{ file.name }}</strong>
            <span class="muted">{{ formatAttachmentSize(file.size) }}</span>
          </div>
          <a
            class="btn ghost"
            :href="attachmentHref(file)"
            :download="file.name"
            rel="noopener"
          >
            {{ t('post.attachmentDownload') }}
          </a>
        </li>
      </ul>
    </section>

    <section id="comments" class="comments panel" :class="{ flash: highlightTarget === 'comments' }">
      <h2>{{ t('post.comments') }}</h2>
      <p v-if="commentsLoading" class="muted">{{ t('post.commentsLoading') }}</p>
      <p v-else-if="commentsError" class="error">{{ commentsError }}</p>
      <ul v-else class="comment-list">
        <li
          v-for="thread in commentThreads"
          :id="`comment-${thread.root.id}`"
          :key="thread.root.id"
          :class="{ flash: highlightTarget === `comment-${thread.root.id}` }"
        >
          <RouterLink
            class="person-avatar sm"
            :to="{ name: 'user', params: { username: thread.root.username } }"
            :aria-label="thread.root.username"
          >
            <img v-if="thread.root.avatarUrl" :src="thread.root.avatarUrl" alt="" />
            <template v-else>{{ (thread.root.username || '?').slice(0, 1).toUpperCase() }}</template>
          </RouterLink>
          <div class="comment-body">
            <div class="comment-head">
              <RouterLink
                class="person-name"
                :to="{ name: 'user', params: { username: thread.root.username } }"
              >
                {{ thread.root.username }}
              </RouterLink>
              <time :datetime="thread.root.createdAt">{{ formatDate(thread.root.createdAt) }}</time>
              <button
                v-if="currentUser"
                class="btn ghost small"
                type="button"
                @click="startReply(thread.root)"
              >
                {{ t('post.reply') }}
              </button>
              <button
                v-if="canDeleteComment(thread.root)"
                class="btn ghost danger small"
                type="button"
                @click="removeComment(thread.root)"
              >
                {{ t('post.delete') }}
              </button>
            </div>
            <p class="comment-text">{{ thread.root.content }}</p>

            <ul v-if="thread.replies.length" class="reply-list">
              <li
                v-for="reply in thread.replies"
                :id="`comment-${reply.id}`"
                :key="reply.id"
                :class="{ flash: highlightTarget === `comment-${reply.id}` }"
              >
                <RouterLink
                  class="person-avatar xs"
                  :to="{ name: 'user', params: { username: reply.username } }"
                  :aria-label="reply.username"
                >
                  <img v-if="reply.avatarUrl" :src="reply.avatarUrl" alt="" />
                  <template v-else>{{ (reply.username || '?').slice(0, 1).toUpperCase() }}</template>
                </RouterLink>
                <div class="comment-body">
                  <div class="comment-head">
                    <RouterLink
                      class="person-name"
                      :to="{ name: 'user', params: { username: reply.username } }"
                    >
                      {{ reply.username }}
                    </RouterLink>
                    <span v-if="reply.replyToUsername" class="reply-to muted">
                      {{ t('post.replyTo', { user: reply.replyToUsername }) }}
                    </span>
                    <time :datetime="reply.createdAt">{{ formatDate(reply.createdAt) }}</time>
                    <button
                      v-if="currentUser"
                      class="btn ghost small"
                      type="button"
                      @click="startReply(reply)"
                    >
                      {{ t('post.reply') }}
                    </button>
                    <button
                      v-if="canDeleteComment(reply)"
                      class="btn ghost danger small"
                      type="button"
                      @click="removeComment(reply)"
                    >
                      {{ t('post.delete') }}
                    </button>
                  </div>
                  <p class="comment-text">{{ reply.content }}</p>
                </div>
              </li>
            </ul>
          </div>
        </li>
      </ul>
      <p v-if="!commentsLoading && comments.length === 0" class="muted">
        {{ t('post.commentsEmpty') }}
      </p>

      <form v-if="currentUser" class="comment-form" @submit.prevent="submitComment">
        <div class="comment-compose">
          <span class="person-avatar sm" aria-hidden="true">
            <img v-if="currentUser.avatarUrl" :src="currentUser.avatarUrl" alt="" />
            <template v-else>{{ (currentUser.username || '?').slice(0, 1).toUpperCase() }}</template>
          </span>
          <div class="comment-compose-fields">
            <div class="comment-compose-label-row">
              <label>{{ replyTarget ? t('post.replyingTo', { user: replyTarget.username }) : t('post.writeComment') }}</label>
              <button
                v-if="replyTarget"
                class="btn ghost small"
                type="button"
                @click="cancelReply"
              >
                {{ t('post.cancelReply') }}
              </button>
            </div>
            <textarea
              ref="commentInputRef"
              v-model="commentText"
              rows="3"
              :placeholder="replyTarget ? t('post.replyPlaceholder') : t('post.commentPlaceholder')"
              required
              maxlength="2000"
            ></textarea>
            <div class="comment-compose-actions">
              <EmojiPicker :label="t('post.emoji')" @pick="insertEmoji" />
              <button class="btn" type="submit" :disabled="commentBusy">
                {{ commentBusy ? t('post.sending') : replyTarget ? t('post.sendReply') : t('post.send') }}
              </button>
            </div>
            <p v-if="commentFormError" class="error">{{ commentFormError }}</p>
          </div>
        </div>
      </form>
      <p v-else class="muted">
        <RouterLink to="/me">{{ t('post.login') }}</RouterLink>{{ t('post.loginToComment') }}
      </p>
    </section>

    <RouterLink class="back" to="/">{{ t('post.back') }}</RouterLink>
      </div>

      <aside
        v-if="tocTree.length"
        class="article-toc-rail"
        :class="{ open: tocOpen }"
      >
        <PostToc
          v-if="tocOpen"
          :tree="tocTree"
          :content-root="proseEl"
          @hide="setTocOpen(false)"
        />
        <button
          v-else
          type="button"
          class="toc-reopen-edge"
          :aria-label="t('post.tocShow')"
          :title="t('post.tocShow')"
          @click="setTocOpen(true)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              d="M5 7h14M5 12h10M5 17h12"
            />
          </svg>
          <span>{{ t('post.toc') }}</span>
        </button>
      </aside>
    </div>

    <div
      v-if="tocTree.length && tocOpen"
      class="toc-backdrop"
      aria-hidden="true"
      @click="setTocOpen(false)"
    ></div>
  </article>
  <p v-else-if="loading" class="muted">{{ t('post.loading') }}</p>
  <p v-else class="error">{{ error || t('post.missing') }}</p>
</template>

<script>
export default { name: 'PostView' }
</script>

<script setup>
import { computed, nextTick, onActivated, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  createComment,
  deleteComment,
  fetchComments,
  fetchPostCached,
  getStoredUser,
  hasSessionHint,
  meCached,
  peekPostCache,
  recordPostView,
  setStoredUser,
  shouldCountUniqueView,
  stashRepostSource,
  warmPostCache,
  fetchFriends,
  sharePostViaDm,
  togglePostDislike,
  togglePostFavorite,
  togglePostLike,
} from '../api'
import { useLocale } from '../composables/useLocale.js'
import { assertNotMuted } from '../composables/useMuteNotice.js'
import EmojiPicker from '../components/EmojiPicker.vue'
import PostToc from '../components/PostToc.vue'
import { renderPostContent } from '../utils/contentFormat.js'
import { renderMermaidBlocks } from '../utils/mermaidBlocks.js'
import { buildTocTree, collectHeadings } from '../utils/postToc.js'
import {
  canUseNativeShare,
  copyText,
  openWeiboShare,
  openXShare,
  postShareUrl,
  qrCodeUrl,
  systemShare,
} from '../utils/share.js'

const props = defineProps({
  slug: { type: String, required: true },
})

const route = useRoute()
const router = useRouter()
const { t, formatDate } = useLocale()

const post = ref(null)
const loading = ref(true)
const postReady = ref(false)
const error = ref('')
const comments = ref([])
const commentsLoading = ref(true)
const commentsError = ref('')
const currentUser = ref(getStoredUser())
const readProgress = ref(0)
function updateReadProgress() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const doc = document.documentElement
  const total = Math.max(1, doc.scrollHeight - window.innerHeight)
  const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100))
  readProgress.value = Number(pct.toFixed(1))
}
const commentInputRef = ref(null)
const commentText = ref('')
const commentBusy = ref(false)
const commentFormError = ref('')
const replyTarget = ref(null)
const likeBusy = ref(false)
const likeHint = ref(false)
const dislikeBusy = ref(false)
const dislikeHint = ref(false)
const favoriteBusy = ref(false)
const favoriteHint = ref(false)
const repostHint = ref(false)
const shareOpen = ref(false)
const shareHint = ref('')
const shareOk = ref(false)
const shareWrapRef = ref(null)
const nativeShareAvailable = ref(false)
const highlightTarget = ref('')
const dmShareOpen = ref(false)
const dmFriends = ref([])
const dmSelected = ref([])
const dmNote = ref('')
const dmShareLoading = ref(false)
const dmShareBusy = ref(false)
const dmShareError = ref('')
const dmNeedLogin = ref(false)
const engageHint = ref('')
const engageHintOk = ref(true)
let shareHintTimer = null
let highlightTimer = null
let engageHintTimer = null

const shareQrSrc = computed(() => qrCodeUrl(postShareUrl(props.slug), 132))

function flashEngage(msg, ok = true) {
  engageHint.value = msg
  engageHintOk.value = ok
  if (engageHintTimer) clearTimeout(engageHintTimer)
  engageHintTimer = setTimeout(() => {
    engageHint.value = ''
  }, 2600)
}

function toggleShare() {
  shareOpen.value = !shareOpen.value
  if (shareOpen.value) {
    shareHint.value = ''
    nativeShareAvailable.value = canUseNativeShare()
  }
}

function closeShare() {
  shareOpen.value = false
}

function onShareDocPointer(event) {
  if (!shareOpen.value) return
  const el = event.target
  if (!(el instanceof Element)) return
  if (shareWrapRef.value?.contains(el)) return
  closeShare()
}

async function onCopyLink() {
  try {
    const ok = await copyText(postShareUrl(props.slug))
    flashShare(ok ? t('share.copied') : t('share.copyFailed'), ok)
  } catch {
    flashShare(t('share.copyFailed'), false)
  }
}

function onShareWeibo() {
  openWeiboShare({ url: postShareUrl(props.slug), title: post.value?.title || '' })
  flashShare(t('share.opened'), true)
}

function onShareX() {
  openXShare({ url: postShareUrl(props.slug), title: post.value?.title || '' })
  flashShare(t('share.opened'), true)
}

async function onSystemShare() {
  try {
    await systemShare({
      title: post.value?.title || '',
      text: post.value?.excerpt || post.value?.title || '',
      url: postShareUrl(props.slug),
    })
    flashShare(t('share.shared'), true)
  } catch (err) {
    if (err?.name === 'AbortError') return
    // 桌面端不支持时自动降级为复制链接
    try {
      const ok = await copyText(postShareUrl(props.slug))
      flashShare(ok ? t('share.fallbackCopied') : t('share.systemUnavailable'), ok)
    } catch {
      flashShare(t('share.systemUnavailable'), false)
    }
  }
}

function flashShare(msg, ok = true) {
  shareHint.value = msg
  shareOk.value = ok
  if (shareHintTimer) clearTimeout(shareHintTimer)
  shareHintTimer = setTimeout(() => {
    shareHint.value = ''
  }, 2200)
}

const renderedHtml = computed(() => {
  if (!post.value) return ''
  return renderPostContent(post.value.content || '')
})

function formatAttachmentSize(n) {
  const size = Number(n || 0)
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

function attachmentHref(file) {
  const base = String(file?.url || '')
  if (!base) return '#'
  const name = encodeURIComponent(file?.name || 'download')
  return `${base}${base.includes('?') ? '&' : '?'}download=${name}`
}

const proseEl = ref(null)
const tocTree = ref([])
const TOC_STORAGE_KEY = 'mohhen-post-toc-open'

function readTocOpen() {
  try {
    const v = localStorage.getItem(TOC_STORAGE_KEY)
    if (v === null) {
      return typeof window !== 'undefined' && window.matchMedia('(min-width: 981px)').matches
    }
    return v !== '0'
  } catch {
    return true
  }
}

const tocOpen = ref(readTocOpen())
const TOC_MQ = '(min-width: 981px)'
let tocMq = null

function setTocOpen(open) {
  tocOpen.value = open
  try {
    localStorage.setItem(TOC_STORAGE_KEY, open ? '1' : '0')
  } catch {
    /* ignore */
  }
}

/** 窄屏强制收起抽屉，不改写桌面端记忆 */
function syncTocToViewport() {
  if (typeof window === 'undefined') return
  if (!window.matchMedia(TOC_MQ).matches && tocOpen.value) {
    tocOpen.value = false
  }
}

function enhanceMacCodeBlocks(root) {
  const blocks = root.querySelectorAll('pre')
  for (const pre of blocks) {
    if (pre.classList.contains('mermaid') || pre.closest('.code-mac-wrap')) continue
    const code = pre.querySelector('code')
    const langMatch = (code?.className || '').match(/language-([\w+-]+)/i)
    const lang = langMatch ? langMatch[1].toUpperCase() : 'CODE'

    const wrap = document.createElement('div')
    wrap.className = 'code-mac-wrap'

    const bar = document.createElement('div')
    bar.className = 'code-mac-bar'

    const dots = document.createElement('span')
    dots.className = 'code-mac-dots'
    dots.setAttribute('aria-hidden', 'true')
    dots.innerHTML = '<i></i><i></i><i></i>'

    const label = document.createElement('span')
    label.className = 'code-mac-lang'
    label.textContent = lang

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'code-mac-copy'
    btn.textContent = '复制'
    btn.addEventListener('click', async () => {
      const text = code ? code.innerText : pre.innerText
      try {
        await navigator.clipboard.writeText(text)
        btn.textContent = '已复制 ✓'
        btn.classList.add('copied')
        setTimeout(() => {
          btn.textContent = '复制'
          btn.classList.remove('copied')
        }, 1600)
      } catch {
        btn.textContent = '复制失败'
        setTimeout(() => { btn.textContent = '复制' }, 1400)
      }
    })

    bar.append(dots, label, btn)
    pre.parentNode?.insertBefore(wrap, pre)
    wrap.append(bar, pre)
  }
}

async function refreshProseExtras() {
  await nextTick()
  await nextTick()
  const root = proseEl.value
  if (!root) {
    tocTree.value = []
    return
  }
  const items = collectHeadings(root)
  tocTree.value = items.length >= 2 ? buildTocTree(items) : []
  enhanceMacCodeBlocks(root)
  await renderMermaidBlocks(root)
}

watch(renderedHtml, () => {
  refreshProseExtras()
}, { flush: 'post' })

const authorLetter = computed(() =>
  (post.value?.authorUsername || '?').slice(0, 1).toUpperCase(),
)

/** Others' published posts can be republished (not your own). */
const canRepost = computed(() => {
  const p = post.value
  if (!p?.slug || !p.published) return false
  if (p.visibility && p.visibility !== 'public') return false
  const meUser = currentUser.value
  if (!meUser) return true
  if (p.authorId && meUser.id && p.authorId === meUser.id) return false
  if (p.authorUsername && meUser.username && p.authorUsername === meUser.username) return false
  return true
})

const repostLoginTo = computed(() => ({
  name: 'me',
  query: {
    next: `/admin?repost=${props.slug}`,
  },
}))

function goRepost() {
  repostHint.value = false
  if (!currentUser.value) {
    repostHint.value = true
    router.push(repostLoginTo.value)
    return
  }
  if (post.value) stashRepostSource(post.value)
  router.push({
    name: 'admin',
    query: { repost: props.slug },
  })
}

const commentThreads = computed(() => {
  const roots = []
  const repliesByParent = new Map()
  for (const c of comments.value) {
    if (c.parentId) {
      const list = repliesByParent.get(c.parentId) || []
      list.push(c)
      repliesByParent.set(c.parentId, list)
    } else {
      roots.push(c)
    }
  }
  return roots.map((root) => ({
    root,
    replies: repliesByParent.get(root.id) || [],
  }))
})

function canDeleteComment(c) {
  if (!currentUser.value) return false
  return currentUser.value.role === 'admin' || currentUser.value.id === c.userId
}

async function trackView() {
  try {
    const countView = shouldCountUniqueView(props.slug)
    const data = await recordPostView(props.slug, { countView })
    if (post.value && data) {
      post.value = {
        ...post.value,
        viewCount: data.viewCount,
        clickCount: data.clickCount,
        likeCount: data.likeCount ?? post.value.likeCount,
      }
    }
  } catch {
    /* ignore view errors */
  }
}

async function loadComments() {
  commentsLoading.value = true
  commentsError.value = ''
  try {
    comments.value = await fetchComments(props.slug)
    if (post.value) {
      post.value = { ...post.value, commentCount: comments.value.length }
    }
  } catch (err) {
    commentsError.value = err.message || t('post.commentsFailed')
  } finally {
    commentsLoading.value = false
  }
}

async function load({ soft = false, force = false } = {}) {
  likeHint.value = false
  dislikeHint.value = false
  favoriteHint.value = false
  repostHint.value = false
  error.value = ''

  const cached = peekPostCache(props.slug)
  if (cached && (soft || !post.value || post.value.slug !== props.slug)) {
    post.value = cached
    loading.value = false
  } else if (!soft) {
    loading.value = true
    if (!post.value || post.value.slug !== props.slug) post.value = null
  }

  const commentsPromise = loadComments()
  const viewPromise = soft ? Promise.resolve() : trackView()

  try {
    const data = await fetchPostCached(props.slug, { force })
    post.value = data
    warmPostCache(props.slug, data)
    loading.value = false
    await Promise.all([commentsPromise, viewPromise])
    await scrollToHashTarget()
  } catch (err) {
    if (!post.value) {
      if (err.status === 401 && (err.code === 'friends' || err.code === 'private')) {
        error.value = t('post.loginForVisibility')
      } else if (err.code === 'friends') {
        error.value = t('post.friendsOnly')
      } else if (err.code === 'private') {
        error.value = t('post.privateOnly')
      } else {
        error.value = err.message || t('post.loadFailed')
      }
    }
    loading.value = false
  } finally {
    postReady.value = true
  }
}

async function scrollToHashTarget() {
  const hash = route.hash?.replace(/^#/, '')
  if (!hash) return
  await nextTick()

  for (let i = 0; i < 8; i++) {
    await new Promise((r) => setTimeout(r, 80))
    let el = document.getElementById(hash)
    if (!el && hash.startsWith('comment-')) el = document.getElementById('comments')
    if (!el) continue
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    highlightTarget.value = el.id
    if (highlightTimer) clearTimeout(highlightTimer)
    highlightTimer = setTimeout(() => {
      highlightTarget.value = ''
    }, 1800)
    return
  }
}

async function onLike() {
  likeHint.value = false
  dislikeHint.value = false
  favoriteHint.value = false
  if (!currentUser.value) {
    likeHint.value = true
    return
  }
  likeBusy.value = true
  try {
    const data = await togglePostLike(props.slug)
    if (post.value) {
      post.value = {
        ...post.value,
        likedByMe: data.likedByMe,
        likeCount: data.likeCount,
        dislikedByMe: data.dislikedByMe ?? false,
        dislikeCount: data.dislikeCount ?? post.value.dislikeCount,
        viewCount: data.viewCount ?? post.value.viewCount,
        commentCount: data.commentCount ?? post.value.commentCount,
        heat: data.heat,
      }
    }
  } catch (err) {
    if (String(err.message || '').includes('Unauthorized')) {
      likeHint.value = true
      currentUser.value = null
    }
  } finally {
    likeBusy.value = false
  }
}

async function onDislike() {
  likeHint.value = false
  dislikeHint.value = false
  favoriteHint.value = false
  if (!currentUser.value) {
    dislikeHint.value = true
    return
  }
  dislikeBusy.value = true
  try {
    const data = await togglePostDislike(props.slug)
    if (post.value) {
      post.value = {
        ...post.value,
        dislikedByMe: data.dislikedByMe,
        dislikeCount: data.dislikeCount,
        likedByMe: data.likedByMe ?? false,
        likeCount: data.likeCount ?? post.value.likeCount,
        viewCount: data.viewCount ?? post.value.viewCount,
        commentCount: data.commentCount ?? post.value.commentCount,
        heat: data.heat,
      }
    }
  } catch (err) {
    if (String(err.message || '').includes('Unauthorized')) {
      dislikeHint.value = true
      currentUser.value = null
    }
  } finally {
    dislikeBusy.value = false
  }
}

async function openDmShare() {
  dmShareError.value = ''
  dmNote.value = ''
  dmSelected.value = []
  dmFriends.value = []
  dmNeedLogin.value = false
  closeShare()
  dmShareOpen.value = true
  dmShareLoading.value = true

  try {
    // Refresh session only when a session hint exists to avoid noisy 401s for guests
    if (!hasSessionHint()) {
      currentUser.value = null
    } else {
      try {
        const data = await meCached()
        if (data?.user) {
          currentUser.value = data.user
          setStoredUser(data.user)
        } else {
          currentUser.value = null
          setStoredUser(null, { clearHint: true })
        }
      } catch {
        currentUser.value = null
        setStoredUser(null, { clearHint: true })
      }
    }

    if (!currentUser.value) {
      dmNeedLogin.value = true
      return
    }

    const list = await fetchFriends()
    dmFriends.value = Array.isArray(list) ? list : []
  } catch (err) {
    dmFriends.value = []
    if (err?.status === 401 || String(err.message || '').includes('Unauthorized')) {
      currentUser.value = null
      dmNeedLogin.value = true
      return
    }
    dmShareError.value = err.message || t('share.dmFailed')
  } finally {
    dmShareLoading.value = false
  }
}

async function sendDmShare() {
  const selected = Array.isArray(dmSelected.value) ? dmSelected.value : []
  if (!selected.length) return
  if (!assertNotMuted(currentUser.value)) return
  dmShareBusy.value = true
  dmShareError.value = ''
  try {
    const data = await sharePostViaDm(props.slug, {
      usernames: selected,
      note: String(dmNote.value || '').trim(),
    })
    dmShareOpen.value = false
    const sent = Number(data?.sent || 0)
    const skipped = Number(data?.skipped || 0)
    if (skipped > 0) {
      flashEngage(t('share.dmPartial', { sent, skipped }), true)
    } else {
      flashEngage(t('share.dmOk', { count: sent }), true)
    }
  } catch (err) {
    if (err?.status === 401 || String(err.message || '').includes('Unauthorized')) {
      currentUser.value = null
      dmNeedLogin.value = true
      dmShareError.value = ''
    } else {
      dmShareError.value = err.message || t('share.dmFailed')
    }
  } finally {
    dmShareBusy.value = false
  }
}

async function onFavorite() {
  likeHint.value = false
  dislikeHint.value = false
  favoriteHint.value = false
  if (!currentUser.value) {
    favoriteHint.value = true
    return
  }
  favoriteBusy.value = true
  try {
    const data = await togglePostFavorite(props.slug)
    if (post.value) {
      post.value = {
        ...post.value,
        favoritedByMe: data.favoritedByMe,
        favoriteCount: data.favoriteCount,
        likeCount: data.likeCount ?? post.value.likeCount,
        dislikeCount: data.dislikeCount ?? post.value.dislikeCount,
        viewCount: data.viewCount ?? post.value.viewCount,
        commentCount: data.commentCount ?? post.value.commentCount,
        heat: data.heat,
      }
    }
  } catch (err) {
    if (String(err.message || '').includes('Unauthorized')) {
      favoriteHint.value = true
      currentUser.value = null
    }
  } finally {
    favoriteBusy.value = false
  }
}

async function submitComment() {
  if (!assertNotMuted(currentUser.value)) return
  commentBusy.value = true
  commentFormError.value = ''
  try {
    const parentId = replyTarget.value?.parentId || replyTarget.value?.id || null
    const created = await createComment(props.slug, commentText.value.trim(), parentId)
    comments.value = [...comments.value, created]
    commentText.value = ''
    replyTarget.value = null
    if (post.value) {
      post.value = { ...post.value, commentCount: (post.value.commentCount || 0) + 1 }
    }
  } catch (err) {
    commentFormError.value = err.message || t('post.sendFailed')
  } finally {
    commentBusy.value = false
  }
}

function startReply(comment) {
  replyTarget.value = comment
  nextTick(() => {
    commentInputRef.value?.focus()
    commentInputRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

function cancelReply() {
  replyTarget.value = null
}

function insertEmoji(emoji) {
  const el = commentInputRef.value
  const text = commentText.value || ''
  if (!el) {
    commentText.value = text + emoji
    return
  }
  const start = el.selectionStart ?? text.length
  const end = el.selectionEnd ?? text.length
  commentText.value = text.slice(0, start) + emoji + text.slice(end)
  nextTick(() => {
    const pos = start + emoji.length
    el.focus()
    el.setSelectionRange(pos, pos)
  })
}

async function removeComment(c) {
  if (!confirm(t('post.deleteConfirm'))) return
  try {
    await deleteComment(c.id)
    const removedIds = new Set([c.id])
    if (!c.parentId) {
      for (const item of comments.value) {
        if (item.parentId === c.id) removedIds.add(item.id)
      }
    }
    comments.value = comments.value.filter((x) => !removedIds.has(x.id))
    if (post.value) {
      post.value = {
        ...post.value,
        commentCount: Math.max(0, (post.value.commentCount || removedIds.size) - removedIds.size),
      }
    }
    if (replyTarget.value && removedIds.has(replyTarget.value.id)) {
      replyTarget.value = null
    }
  } catch (err) {
    commentsError.value = err.message || t('post.deleteFailed')
  }
}

async function restoreUser() {
  const stored = getStoredUser()
  if (stored) currentUser.value = stored
  if (!hasSessionHint()) {
    currentUser.value = null
    return
  }
  try {
    const data = await meCached()
    currentUser.value = data.user
  } catch {
    currentUser.value = null
  }
}

onMounted(() => {
  restoreUser()
  load()
  nativeShareAvailable.value = canUseNativeShare()
  document.addEventListener('pointerdown', onShareDocPointer)
  window.addEventListener('scroll', updateReadProgress, { passive: true })
  updateReadProgress()
  syncTocToViewport()
  if (typeof window !== 'undefined') {
    tocMq = window.matchMedia(TOC_MQ)
    tocMq.addEventListener?.('change', syncTocToViewport)
    tocMq.addListener?.(syncTocToViewport)
  }
})

onActivated(() => {
  updateReadProgress()
  if (!postReady.value) return
  if (post.value?.slug === props.slug) {
    load({ soft: true, force: false })
  }
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', onShareDocPointer)
  window.removeEventListener('scroll', updateReadProgress)
  if (shareHintTimer) clearTimeout(shareHintTimer)
  if (highlightTimer) clearTimeout(highlightTimer)
  if (tocMq) {
    tocMq.removeEventListener?.('change', syncTocToViewport)
    tocMq.removeListener?.(syncTocToViewport)
    tocMq = null
  }
})

watch(() => props.slug, () => {
  closeShare()
  postReady.value = false
  load()
})
watch(
  () => route.hash,
  () => {
    if (post.value && !loading.value) scrollToHashTarget()
  },
)
</script>

<style scoped>
.post-header {
  margin-bottom: 0.35rem;
}

.post-header h1 {
  margin: 0.85rem 0 0;
}

.post-hero-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 1.65rem 1.75rem 2rem;
  margin-bottom: 1rem;
  border: 1px solid var(--line);
  background:
    radial-gradient(ellipse 70% 110% at 95% 0%, var(--accent-soft), transparent 62%),
    radial-gradient(ellipse 55% 95% at 0% 100%, color-mix(in srgb, var(--accent-2) 12%, transparent), transparent 60%),
    var(--surface-solid);
  box-shadow: var(--shadow);
}

.post-hero-wave {
  position: absolute;
  left: -8%;
  right: -8%;
  bottom: -22px;
  height: 44px;
  border-radius: 50%;
  background: var(--accent-soft);
  pointer-events: none;
}

.post-hero-body {
  position: relative;
  z-index: 1;
}

.post-summary-box {
  margin: 0.95rem 0 0;
  padding: 0.72rem 0.95rem;
  border-radius: 12px;
  border-left: 3px solid var(--accent);
  background: var(--accent-soft);
  color: var(--prose-ink);
  font-size: 0.92rem;
  line-height: 1.65;
}

.person-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  max-width: 100%;
  padding: 0.2rem 0.35rem 0.2rem 0.2rem;
  margin: 0 -0.2rem;
  border-radius: 14px;
  transition: background 0.2s ease;
}

.person-chip:hover {
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  color: inherit;
}

.person-avatar {
  width: 2.7rem;
  height: 2.7rem;
  border-radius: 12px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  overflow: hidden;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--accent);
  background: var(--stat-bg);
  border: 1px solid var(--line);
  text-decoration: none;
}

.person-avatar.sm {
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 10px;
  font-size: 0.92rem;
}

.person-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.person-text {
  display: grid;
  gap: 0.08rem;
  min-width: 0;
}

.person-name {
  font-weight: 650;
  line-height: 1.2;
  text-decoration: none;
  color: inherit;
}

.person-name:hover {
  color: var(--accent);
}

.person-sub {
  color: var(--muted);
  font-size: 0.82rem;
}

.engage-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 0.85rem;
  margin: 1rem 0 1.5rem;
  scroll-margin-top: 5.5rem;
}

.engage-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 0.85rem;
}

.engage-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.55rem;
  flex: 1 1 auto;
  min-width: 0;
}

.engage-stat {
  font-size: 0.92rem;
}

.like-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  font-weight: 600;
  font-size: 0.9rem;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.like-btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
}

.like-btn.active {
  border-color: #e11d48;
  color: #e11d48;
  background: color-mix(in srgb, #e11d48 8%, transparent);
}

.dislike-btn.active {
  border-color: #64748b;
  color: #64748b;
  background: color-mix(in srgb, #64748b 10%, transparent);
}

.favorite-btn.active {
  border-color: #ca8a04;
  color: #ca8a04;
  background: color-mix(in srgb, #ca8a04 10%, transparent);
}

.like-btn.busy {
  opacity: 0.65;
}

.like-hint {
  margin: 0;
  width: 100%;
  font-size: 0.88rem;
}

.like-hint.ok {
  color: var(--accent);
}

.repost-card {
  display: grid;
  gap: 0.25rem;
  margin: 1.25rem 0 0;
  padding: 0.85rem 1rem;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 0.5rem;
  background: color-mix(in srgb, var(--surface) 88%, var(--accent));
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.repost-card:hover {
  border-color: var(--accent);
}

.repost-label {
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
}

.repost-card strong {
  font-size: 1rem;
  line-height: 1.35;
}

.dm-share-mask {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: color-mix(in srgb, #0b1220 55%, transparent);
  backdrop-filter: blur(4px);
}

.dm-share-panel {
  width: min(22.5rem, 100%);
  display: grid;
  gap: 0.75rem;
  padding: 1rem 1.05rem 1.05rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
  box-shadow: 0 18px 50px color-mix(in srgb, #000 35%, transparent);
}

.dm-share-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.dm-share-head strong {
  font-size: 1.05rem;
  line-height: 1.3;
}

.dm-share-sub {
  margin: 0.2rem 0 0;
  font-size: 0.8rem;
}

.dm-share-close {
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--muted);
  font-size: 1.2rem;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
}

.dm-share-close:hover {
  color: var(--ink);
  border-color: var(--accent);
}

.dm-share-preview {
  display: grid;
  gap: 0.15rem;
  padding: 0.65rem 0.75rem;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 8%, var(--surface));
}

.dm-share-preview-label {
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 650;
}

.dm-share-preview strong {
  font-size: 0.92rem;
  line-height: 1.35;
}

.dm-share-body {
  min-height: 0;
}

.dm-share-status {
  margin: 0;
  padding: 0.55rem 0.15rem;
  font-size: 0.88rem;
}

.dm-friend-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 13.5rem;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.dm-friend {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.55rem;
  padding: 0.45rem 0.55rem;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.dm-friend input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.dm-friend:hover {
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.dm-friend.on {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--accent) 28%, var(--line));
}

.dm-friend-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 9px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-weight: 700;
  font-size: 0.85rem;
}

.dm-friend-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dm-friend-name {
  font-size: 0.92rem;
  font-weight: 600;
}

.dm-friend-check {
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: transparent;
  font-size: 0.7rem;
  display: grid;
  place-items: center;
}

.dm-friend.on .dm-friend-check {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.dm-note {
  display: grid;
  gap: 0.3rem;
  font-size: 0.82rem;
  color: var(--muted);
}

.dm-note input {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.55rem 0.7rem;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  color: var(--ink);
  font: inherit;
}

.dm-note input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.dm-share-actions {
  display: grid;
}

.dm-share-send {
  width: 100%;
  justify-content: center;
}

.share-wrap {
  position: relative;
  margin-left: auto;
}

.engage-actions .share-wrap {
  margin-left: 0;
}

.engage-actions .like-btn,
.engage-actions .share-btn {
  justify-content: center;
}

.share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--muted);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
  font-size: 0.82rem;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.share-btn:hover,
.share-trigger[aria-expanded='true'] {
  border-color: var(--accent);
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.share-panel {
  position: absolute;
  right: 0;
  top: calc(100% + 0.45rem);
  width: min(17.5rem, calc(100vw - 2rem));
  z-index: 30;
  padding: 0.85rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow);
  backdrop-filter: blur(10px);
  animation: rise 0.25s ease both;
}

.share-panel-title {
  margin: 0 0 0.65rem;
  font-size: 0.88rem;
  font-weight: 650;
}

.share-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}

.share-action {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 1px solid var(--line);
  background: transparent;
  color: inherit;
  border-radius: 10px;
  padding: 0.5rem 0.55rem;
  font-size: 0.82rem;
  text-align: left;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.share-action:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.share-ico {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 6px;
  display: grid;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  background: var(--stat-bg);
  color: var(--accent);
  flex-shrink: 0;
}

.share-qr {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px dashed var(--line);
  display: grid;
  justify-items: center;
  gap: 0.35rem;
}

.share-qr img {
  width: 132px;
  height: 132px;
  border-radius: 10px;
  background: #fff;
  padding: 0.35rem;
  border: 1px solid var(--line);
}

.share-qr p {
  margin: 0;
  font-size: 0.78rem;
  text-align: center;
}

.share-feedback {
  margin: 0.55rem 0 0;
  font-size: 0.82rem;
  color: var(--danger);
}

.share-feedback.ok {
  color: var(--accent);
}

.flash {
  animation: notify-flash 1.6s ease;
  border-radius: 12px;
}

@keyframes notify-flash {
  0%,
  100% {
    box-shadow: none;
    background-color: transparent;
  }
  20%,
  55% {
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 45%, transparent);
    background-color: color-mix(in srgb, var(--accent) 10%, transparent);
  }
}

.attachments {
  margin-top: 2rem;
}

.attachments h2 {
  margin: 0 0 0.85rem;
  font-size: 1.15rem;
}

.attachment-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.attachment-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.7rem 0;
  border-top: 1px solid var(--line);
  min-width: 0;
}

.attachment-list li:last-child {
  border-bottom: 1px solid var(--line);
}

.attachment-meta {
  min-width: 0;
  display: grid;
  gap: 0.15rem;
}

.attachment-meta strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.comments {
  margin-top: 2.5rem;
  scroll-margin-top: 5.5rem;
}

.comment-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
  display: grid;
  gap: 0.95rem;
}

.comment-list > li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.7rem;
  align-items: start;
  padding: 0.55rem 0.5rem;
  border-radius: 12px;
  scroll-margin-top: 5.5rem;
}

.comment-body {
  min-width: 0;
}

.comment-text {
  margin: 0.2rem 0 0;
  line-height: 1.55;
  color: var(--prose-ink);
  white-space: pre-wrap;
  word-break: break-word;
}

.comment-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.65rem;
}

.comment-head time {
  color: var(--muted);
  font-size: 0.85rem;
}

.reply-to {
  font-size: 0.85rem;
}

.reply-list {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0.65rem 0 0 0.85rem;
  border-left: 2px solid var(--line);
  display: grid;
  gap: 0.75rem;
}

.reply-list > li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: start;
  scroll-margin-top: 5.5rem;
}

.person-avatar.xs {
  width: 1.85rem;
  height: 1.85rem;
  font-size: 0.75rem;
}

.btn.small {
  padding: 0.25rem 0.55rem;
  font-size: 0.85rem;
}

.comment-form {
  margin-top: 1.25rem;
}

.comment-compose {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.7rem;
  align-items: start;
}

.comment-compose-fields {
  display: grid;
  gap: 0.55rem;
  min-width: 0;
}

.comment-compose-label-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
}

.comment-compose-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.comment-compose-actions .btn {
  justify-self: start;
}


.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}

.article-layout.has-toc {
  grid-template-columns: minmax(0, 1fr) minmax(17.5rem, 20.5rem);
  gap: 1.75rem;
}

.article-main {
  min-width: 0;
  overflow-wrap: anywhere;
}

.article-toc-rail {
  position: sticky;
  top: 5.5rem;
  align-self: start;
  z-index: 20;
  max-height: calc(100vh - 2rem);
  width: 100%;
}

.article-toc-rail:not(.open) {
  display: flex;
  justify-content: flex-end;
}

.article-toc-rail :deep(.post-toc) {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  max-height: calc(100vh - 2rem);
  padding: 0.9rem 0.85rem 1rem;
  border: 1px solid color-mix(in srgb, var(--line) 85%, transparent);
  border-radius: 14px;
  background: var(--toc-bg, var(--surface));
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px) saturate(1.15);
  -webkit-backdrop-filter: blur(14px) saturate(1.15);
}

.article-toc-rail :deep(.post-toc-head) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0 0.15rem 0.45rem;
  border-bottom: 1px solid color-mix(in srgb, var(--line) 80%, transparent);
}

.article-toc-rail :deep(.post-toc-head strong) {
  font-family: var(--font-display);
  font-size: 0.98rem;
  letter-spacing: 0.02em;
  color: var(--ink);
}

.article-toc-rail :deep(.post-toc-icon-btn),
.toc-reopen-edge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  border: 1px solid color-mix(in srgb, var(--line) 90%, transparent);
  background: var(--toc-bg, var(--surface));
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.article-toc-rail :deep(.post-toc-icon-btn) {
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 8px;
  padding: 0;
  background: color-mix(in srgb, var(--toc-bg, var(--surface)) 70%, transparent);
}

.article-toc-rail :deep(.post-toc-icon-btn svg),
.toc-reopen-edge svg {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.article-toc-rail :deep(.post-toc-icon-btn:hover),
.toc-reopen-edge:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  color: var(--accent);
}

.article-toc-rail :deep(.post-toc-nav) {
  overflow: auto;
  overscroll-behavior: contain;
  padding-right: 0.1rem;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.article-toc-rail :deep(.post-toc-nav::-webkit-scrollbar) {
  width: 0;
  height: 0;
  display: none;
}

.article-toc-rail :deep(.post-toc-list) {
  list-style: none;
  margin: 0;
  padding: 0;
}

.article-toc-rail :deep(.post-toc-row) {
  display: grid;
  grid-template-columns: 1.1rem 1fr;
  gap: 0.2rem;
  align-items: start;
}

.article-toc-rail :deep(.post-toc-twist) {
  width: 1.1rem;
  height: 1.35rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.article-toc-rail :deep(.post-toc-twist svg) {
  width: 0.72rem;
  height: 0.72rem;
  transition: transform 0.15s ease;
}

.article-toc-rail :deep(.post-toc-twist.open svg) {
  transform: rotate(90deg);
}

.article-toc-rail :deep(.post-toc-twist.spacer) {
  cursor: default;
  visibility: hidden;
}

.article-toc-rail :deep(.post-toc-link) {
  border: 0;
  background: transparent;
  text-align: left;
  padding: 0.3rem 0.45rem;
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.84rem;
  line-height: 1.4;
  cursor: pointer;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.15s ease, background 0.15s ease;
}

.article-toc-rail :deep(.post-toc-link:hover) {
  color: var(--ink);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.article-toc-rail :deep(.post-toc-link.active) {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  font-weight: 600;
}

.toc-reopen-edge {
  width: 3.25rem;
  height: 3.25rem;
  min-height: 0;
  flex-direction: column;
  padding: 0.35rem 0.25rem;
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 600;
  gap: 0.18rem;
  box-shadow: var(--shadow);
  letter-spacing: 0.04em;
  line-height: 1.1;
}

.toc-reopen-edge span {
  writing-mode: horizontal-tb;
  text-orientation: mixed;
  white-space: nowrap;
}

.toc-backdrop {
  display: none;
}

@media (max-width: 980px) {
  /* 手机端单列正文；大纲完全隐藏 */
  .article-layout,
  .article-layout.has-toc {
    display: block;
    grid-template-columns: none;
    gap: 0;
  }

  .article-main {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .post-header h1 {
    font-size: clamp(1.7rem, 7.5vw, 2.2rem);
    line-height: 1.2;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .engage-bar {
    display: grid;
    gap: 0.55rem;
    width: 100%;
  }

  .engage-meta {
    gap: 0.65rem;
  }

  .engage-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.45rem;
    width: 100%;
    flex: none;
  }

  .engage-actions .like-btn,
  .engage-actions .share-btn,
  .engage-actions .share-wrap {
    width: 100%;
    min-width: 0;
  }

  .engage-actions .like-btn,
  .engage-actions .share-btn {
    padding: 0.42rem 0.5rem;
    font-size: 0.82rem;
    justify-content: center;
    white-space: nowrap;
  }

  .engage-actions .share-wrap .share-btn {
    width: 100%;
  }

  .engage-actions .share-panel {
    left: 0;
    right: auto;
    width: min(17.5rem, calc(100vw - 2rem));
  }

  .article-toc-rail,
  .article-toc-rail:not(.open),
  .article-toc-rail.open,
  .toc-reopen-edge,
  .toc-backdrop,
  .article.toc-open .toc-backdrop {
    display: none !important;
  }
}
</style>
