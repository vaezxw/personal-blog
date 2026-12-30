/** 根据文章标题/slug 确定性生成现代渐变几何默认封面样式（无需改 D1 表结构） */

const COVER_PALETTES = [
  {
    bg: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 52%, #38bdf8 100%)',
    orb1: 'rgba(255, 255, 255, 0.28)',
    orb2: 'rgba(14, 165, 233, 0.35)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 55%, #5eead4 100%)',
    orb1: 'rgba(255, 255, 255, 0.26)',
    orb2: 'rgba(20, 184, 166, 0.3)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #6d28d9 0%, #8b5cf6 52%, #ec4899 100%)',
    orb1: 'rgba(255, 255, 255, 0.24)',
    orb2: 'rgba(236, 72, 153, 0.32)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #1d4ed8 0%, #4f46e5 56%, #818cf8 100%)',
    orb1: 'rgba(255, 255, 255, 0.24)',
    orb2: 'rgba(129, 140, 248, 0.34)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #0369a1 0%, #0284c7 48%, #2dd4bf 100%)',
    orb1: 'rgba(255, 255, 255, 0.25)',
    orb2: 'rgba(45, 212, 191, 0.32)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #be185d 0%, #e11d48 52%, #fb7185 100%)',
    orb1: 'rgba(255, 255, 255, 0.24)',
    orb2: 'rgba(251, 146, 60, 0.34)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
  {
    bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0ea5e9 100%)',
    orb1: 'rgba(56, 189, 248, 0.3)',
    orb2: 'rgba(99, 102, 241, 0.34)',
    tag: 'rgba(255, 255, 255, 0.16)',
  },
  {
    bg: 'linear-gradient(135deg, #047857 0%, #0891b2 55%, #3b82f6 100%)',
    orb1: 'rgba(255, 255, 255, 0.22)',
    orb2: 'rgba(59, 130, 246, 0.32)',
    tag: 'rgba(255, 255, 255, 0.2)',
  },
]

const KEYWORD_BADGES = [
  { re: /three|3d|blender|孪生|webgl|glb|plant[\s-]*station/i, label: '3D TWIN', fallbackImg: '/projects/plant-station-3d/02-present-twin.webp' },
  { re: /rust|tauri|git|cli|gbs|mcp|branch/i, label: 'TOOLING', fallbackImg: '/projects/git-branch-studio/02-tree-workbench.webp' },
  { re: /mqtt|iot|scada|协议|水表|燃气|mts/i, label: 'IOT / DEV', fallbackImg: '/projects/mts-test-platform/02-mts-protocol-engine.svg' },
  { re: /ai|llm|agent|gpt|claude|gemini|cursor/i, label: 'AI LAB', fallbackImg: '/projects/mohhen/05-ai-chat.webp' },
  { re: /cloudflare|davflare|网盘|r2|webdav/i, label: 'CLOUD', fallbackImg: '/projects/davflare/01-drive-light.webp' },
  { re: /swift|ios|flutter|uni|app|跨端|墨架/i, label: 'MOBILE', fallbackImg: '/projects/ink-shelf/01-shelf.webp' },
  { re: /node|nest|sql|d1|后端|postgres|仪表盘|统计/i, label: 'BACKEND', fallbackImg: '/projects/mohhen/03-analytics-dashboard.webp' },
  { re: /vue|react|next|vite|前端|frontend|css|tailwind/i, label: 'FRONTEND', fallbackImg: '/projects/mohhen/01-home-feed.webp' },
  { re: /随笔|思考|年度|总结|生活|记录/i, label: 'ESSAY', fallbackImg: '/projects/mohhen/06-about-dark.webp' },
]

function extractFirstImage(post) {
  if (post?.coverUrl) return String(post.coverUrl)
  if (post?.cover) return String(post.cover)
  const content = String(post?.content || '')
  if (!content) return ''
  const md = content.match(/!\[[^\]]*\]\(\s*([^)\s]+)[^)]*\)/)
  if (md?.[1]) return md[1]
  const html = content.match(/<img[^>]+src=["']([^"']+)["']/i)
  if (html?.[1]) return html[1]
  return ''
}

function hashString(str) {
  const input = String(str || 'mohhen')
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export function getPostCover(post) {
  const seed = `${post?.slug || ''}:${post?.title || ''}:${post?.id || ''}`
  const hash = hashString(seed)
  const palette = COVER_PALETTES[hash % COVER_PALETTES.length]
  const text = `${post?.title || ''} ${post?.excerpt || ''}`
  const matched = KEYWORD_BADGES.find((item) => item.re.test(text))
  const label = matched ? matched.label : 'ARTICLE'
  const image = extractFirstImage(post) || matched?.fallbackImg || ''
  const rawTitle = String(post?.title || 'M').trim()
  const glyph = (rawTitle.replace(/^[\s#【\[「『]+/, '') || 'M').slice(0, 1).toUpperCase()
  const pattern = hash % 3

  return {
    label,
    image,
    glyph,
    pattern,
    style: {
      '--cover-bg': palette.bg,
      '--cover-orb-1': palette.orb1,
      '--cover-orb-2': palette.orb2,
      '--cover-tag': palette.tag,
    },
  }
}
