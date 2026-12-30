/** 个人档案数据：技术栈 ↔ 项目 双向关联（中英双语） */

const profileZh = {
  name: 'VAE',
  handle: 'vaezxw',
  avatar: '/author-avatar-v2.jpg',
  wechat: 'One_Plus_Vae',
  title: '前端开发工程师',
  location: '上海',
  email: '2148983461@qq.com',
  github: 'https://github.com/vaezxw',
  blog: 'https://mohhen-blog.pages.dev',
  years: '3+',
  education: '苏州大学应用技术学院 · 物联网工程 · 本科',
  tagline: '把复杂业务拆成可维护的前端模块，把 PDF / 打印 / 跨端签署这类「硬骨头」啃成可复用能力。',
  summary: [
    '3 年前端经验，主攻 Vue 生态与企业级 B 端 / 移动端交付。',
    '参与设备生命周期、营收系统、智慧工单 App、三端合同签署等多线并行开发。',
    '擅长表单-heavy 业务、报表导出、PDF 预览签署、uni-app 跨端、浏览器兼容与 Jenkins 工程化落地。',
    '开源维护 uni-app 合同签署组件库，已发布 DCloud 插件市场（MIT 免费）。',
    '自研与主导项目：工业 3D 数字孪生全栈平台「Plant Station 3D Studio」、多仓 Git 分支治理与发布管控工作台「Git Branch Studio v1.0.0」、远传通讯测试平台「MTS」、本博客「墨痕」、Cloudflare 网盘「Davflare」、A 股延迟盯盘台「天才交易台」、Flutter 跨端「墨架」与原生 SwiftUI「墨架 iOS」。',
  ],
  highlights: [
    { label: '多项目并行', value: '6+ 产品线' },
    { label: '跨端交付', value: 'Web / App / Desktop / Flutter / Swift' },
    { label: '组件沉淀', value: 'uni 签署插件 · 已上架' },
    { label: '工程化', value: 'Jenkins · Cloudflare' },
  ],
}

const profileEn = {
  name: 'VAE',
  handle: 'vaezxw',
  avatar: '/author-avatar-v2.jpg',
  wechat: 'One_Plus_Vae',
  title: 'Frontend Engineer',
  location: 'Shanghai',
  email: '2148983461@qq.com',
  github: 'https://github.com/vaezxw',
  blog: 'https://mohhen-blog.pages.dev',
  years: '3+',
  education: 'Soochow University Applied Technology College · IoT Engineering · B.E.',
  tagline:
    'Turn complex business into maintainable frontend modules — and chew through hard problems like PDF, print, and cross-end signing into reusable capabilities.',
  summary: [
    '3+ years in frontend, focused on the Vue ecosystem and enterprise B-end / mobile delivery.',
    'Shipped in parallel across device lifecycle, revenue systems, field-work apps, and multi-end contract signing.',
    'Comfortable with form-heavy flows, report exports, PDF preview & signing, uni-app, browser quirks, and Jenkins-based delivery.',
    'Maintains an open-source uni-app contract-signing UI kit on the DCloud plugin market (MIT, free).',
    'Recent & side projects: full-stack 3D digital twin platform “Plant Station 3D Studio”, multi-repo Git governance workbench “Git Branch Studio v1.0.0”, remote-metering test platform “MTS”, this blog “Mohhen”, Cloudflare drive “Davflare”, delayed A-share desk “Genius Trading Desk”, Flutter “InkShelf”, and native SwiftUI “InkShelf iOS”.',
  ],
  highlights: [
    { label: 'Parallel delivery', value: '6+ product lines' },
    { label: 'Cross-end', value: 'Web / App / Desktop / Flutter / Swift' },
    { label: 'Open source', value: 'uni sign plugin · live' },
    { label: 'Engineering', value: 'Jenkins · Cloudflare' },
  ],
}

const techStackBase = [
  { id: 'vue3', name: 'Vue 3', category: 'core', url: 'https://vuejs.org/', color: '#42b883' },
  { id: 'vue2', name: 'Vue 2', category: 'core', url: 'https://v2.vuejs.org/', color: '#35495e' },
  { id: 'react', name: 'React', category: 'core', url: 'https://react.dev/', color: '#61dafb' },
  { id: 'nextjs', name: 'Next.js', category: 'core', url: 'https://nextjs.org/', color: '#111827' },
  { id: 'ts', name: 'TypeScript', category: 'core', url: 'https://www.typescriptlang.org/', color: '#3178c6' },
  { id: 'js', name: 'JavaScript', category: 'core', url: 'https://developer.mozilla.org/docs/Web/JavaScript', color: '#f7df1e' },
  { id: 'dart', name: 'Dart', category: 'core', url: 'https://dart.dev/', color: '#0175c2' },
  { id: 'swift', name: 'Swift', category: 'core', url: 'https://www.swift.org/', color: '#f05138' },
  { id: 'riverpod', name: 'Riverpod', category: 'core', url: 'https://riverpod.dev/', color: '#88a0ac' },
  { id: 'zustand', name: 'Zustand', category: 'core', url: 'https://zustand-demo.pmnd.rs/', color: '#d97706' },
  { id: 'pinia', name: 'Pinia', category: 'core', url: 'https://pinia.vuejs.org/', color: '#ffd859' },
  { id: 'mcp', name: 'MCP / Apps', category: 'iot', url: 'https://modelcontextprotocol.io/', color: '#10b981' },
  { id: 'oss', name: 'Aliyun OSS', category: 'infra', url: 'https://www.alibabacloud.com/product/object-storage-service', color: '#ff6a00' },
  { id: 'hono', name: 'Hono', category: 'core', url: 'https://hono.dev/', color: '#e36002' },
  { id: 'nestjs', name: 'NestJS', category: 'core', url: 'https://nestjs.com/', color: '#e0234e' },
  { id: 'fastify', name: 'Fastify', category: 'core', url: 'https://fastify.dev/', color: '#0ea5e9' },
  { id: 'rust', name: 'Rust', category: 'core', url: 'https://www.rust-lang.org/', color: '#ce422b' },
  { id: 'tauri', name: 'Tauri', category: 'core', url: 'https://v2.tauri.app/', color: '#24c8db' },
  { id: 'vite', name: 'Vite', category: 'build', url: 'https://vitejs.dev/', color: '#646cff' },
  { id: 'uniapp', name: 'uni-app', category: 'mobile', url: 'https://uniapp.dcloud.net.cn/', color: '#2b9939' },
  { id: 'flutter', name: 'Flutter', category: 'mobile', url: 'https://flutter.dev/', color: '#02569b' },
  { id: 'swiftui', name: 'SwiftUI', category: 'mobile', url: 'https://developer.apple.com/xcode/swiftui/', color: '#0a84ff' },
  { id: 'swiftdata', name: 'SwiftData', category: 'mobile', url: 'https://developer.apple.com/xcode/swiftdata/', color: '#5ac8fa' },
  { id: 'swiftsoup', name: 'SwiftSoup', category: 'mobile', url: 'https://github.com/scinfu/SwiftSoup', color: '#34c759' },
  { id: 'codemagic', name: 'Codemagic', category: 'ops', url: 'https://codemagic.io/', color: '#00d2b8' },
  { id: 'element-plus', name: 'Element Plus', category: 'ui', url: 'https://element-plus.org/', color: '#409eff' },
  { id: 'element-ui', name: 'Element UI', category: 'ui', url: 'https://element.eleme.io/', color: '#409eff' },
  { id: 'mui', name: 'MUI', category: 'ui', url: 'https://mui.com/', color: '#007fff' },
  { id: 'vant', name: 'Vant', category: 'ui', url: 'https://vant-ui.github.io/vant/', color: '#1989fa' },
  { id: 'threejs', name: 'Three.js', category: 'viz', url: 'https://threejs.org/', color: '#049ef4' },
  { id: 'xyflow', name: 'React Flow', category: 'viz', url: 'https://reactflow.dev/', color: '#ff0072' },
  { id: 'echarts', name: 'ECharts', category: 'viz', url: 'https://echarts.apache.org/', color: '#aa344d' },
  {
    id: 'gis',
    name: { zh: 'GIS 地图', en: 'GIS Maps' },
    category: 'viz',
    url: 'https://openlayers.org/',
    color: '#0f766e',
  },
  { id: 'pdfjs', name: 'PDF.js', category: 'media', url: 'https://mozilla.github.io/pdf.js/', color: '#ff7139' },
  { id: 'pdflib', name: 'pdf-lib', category: 'media', url: 'https://pdf-lib.js.org/', color: '#e53e3e' },
  { id: 'canvas', name: 'Canvas', category: 'media', url: 'https://developer.mozilla.org/docs/Web/API/Canvas_API', color: '#06b6d4' },
  { id: 'blender', name: 'Blender / GLB', category: 'media', url: 'https://www.blender.org/', color: '#e87d0d' },
  { id: 'mqtt', name: 'MQTT / IoT', category: 'iot', url: 'https://mqtt.org/', color: '#6366f1' },
  { id: 'websocket', name: 'WebSocket', category: 'iot', url: 'https://developer.mozilla.org/docs/Web/API/WebSocket', color: '#8b5cf6' },
  { id: 'd1', name: 'Cloudflare D1', category: 'infra', url: 'https://developers.cloudflare.com/d1/', color: '#f38020' },
  { id: 'pages', name: 'Pages Functions', category: 'infra', url: 'https://developers.cloudflare.com/pages/', color: '#f38020' },
  { id: 'workers', name: 'Workers', category: 'infra', url: 'https://developers.cloudflare.com/workers/', color: '#f38020' },
  { id: 'kv', name: 'Cloudflare KV', category: 'infra', url: 'https://developers.cloudflare.com/kv/', color: '#f38020' },
  { id: 'r2', name: 'Cloudflare R2', category: 'infra', url: 'https://developers.cloudflare.com/r2/', color: '#f38020' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'infra', url: 'https://www.postgresql.org/', color: '#336791' },
  { id: 'drizzle', name: 'Drizzle ORM', category: 'infra', url: 'https://orm.drizzle.team/', color: '#84cc16' },
  { id: 'chartjs', name: 'Chart.js', category: 'viz', url: 'https://www.chartjs.org/', color: '#ff6384' },
  { id: 'jenkins', name: 'Jenkins', category: 'ops', url: 'https://www.jenkins.io/', color: '#d33833' },
  { id: 'git', name: 'Git / GitLab', category: 'ops', url: 'https://about.gitlab.com/', color: '#fc6d26' },
  { id: 'scss', name: 'SCSS', category: 'style', url: 'https://sass-lang.com/', color: '#cc6699' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'style', url: 'https://tailwindcss.com/', color: '#38bdf8' },
  { id: 'unocss', name: 'UnoCSS', category: 'style', url: 'https://unocss.dev/', color: '#6b7280' },
  { id: 'nginx', name: 'Nginx', category: 'ops', url: 'https://nginx.org/', color: '#009639' },
  { id: 'python', name: 'Python', category: 'core', url: 'https://www.python.org/', color: '#3776ab' },
  { id: 'playwright', name: 'Playwright', category: 'ops', url: 'https://playwright.dev/python/', color: '#2ead33' },
  { id: 'sqlite', name: 'SQLite', category: 'infra', url: 'https://www.sqlite.org/', color: '#003b57' },
]

const projectsBase = [
  {
    id: 'plant-station-3d-studio',
    period: '2026.12',
    repo: 'https://github.com/vaezxw/plant-station-3d-studio',
    tech: [
      'react',
      'ts',
      'vite',
      'threejs',
      'blender',
      'echarts',
      'zustand',
      'tailwindcss',
      'nestjs',
      'fastify',
      'drizzle',
      'postgresql',
      'mqtt',
      'websocket',
      'oss',
      'nginx',
      'jenkins',
    ],
    zh: {
      name: 'Plant Station 3D Studio · 工业数字孪生全栈平台',
      summary:
        '面向燃气智能制造、输配调压、报警监控、水务换热与综合能源站的 3D 工艺低代码搭建与大屏监视全栈平台（Studio 前端 + NestJS 后端 + 离线写实资产与 OSS 管线）。',
      bullets: [
        '3D 渲染与性能优化：React 18 + Three.js 命令式内核（AgX 色调、PCFShadowMap、StaticBatchManager 自动 InstancedMesh 合批、2 级 LOD、零遍历标牌投影、单链防重入 rAF），孝感实测 Draw Call 819 → 342（-58.2%）',
        '写实资产与 OSS 管线：58 项资产（Blender 4.5 建模 35 工业设备 + 21 真兰燃气表，Cycles 离线烘焙 UVMap_AO），KTX2 (ETC1S/UASTC) + Meshopt 压缩（严禁 Draco），57 张透明 WebP 缩略图（manifest v8）与阿里云 OSS 增量直链托管（含自动回退）',
        '低代码大屏与控制台：24 列自由栅格（react-grid-layout）+ @dnd-kit + ECharts 6 与 9 类原子控件、4 套主题（含液态玻璃）、11 模块 / 23 项 RBAC 权限、三栏图文操作手册及 SCADA iframe postMessage 双向桥接',
        '后端服务（plant-station-3d-server）：NestJS 10 + Fastify 4 + Drizzle ORM + PostgreSQL 16 / Local-JSON 双模存储；Brotli/Gzip（-74.9%）+ 弱 ETag/304 + 乐观锁 409、OpenAPI 3.1 / Scalar 文档、PG16 date_bin 时序降采样（88 万行 24h 40ms）、自定义 GLB 自动 Meshopt 优化与阿里云 OSS 上传降级',
      ],
      showcase: {
        tagline: '浏览器内完成工业 3D 工艺搭建、写实 PBR 资产托管、24 列大屏编排与高频 MQTT 实时遥测闭环',
        intro:
          'Plant Station 3D Studio 是一套面向燃气表智能制造、输配调压、报警监控、水务换热与综合能源站的企业级全栈 3D 数字孪生低代码平台。前端以命令式 Three.js 引擎与 React 18 状态层彻底解耦，配合 Blender 4.5 + Cycles AO + KTX2/Meshopt 离线资产管线与阿里云 OSS 增量直链分发；后端由 plant-station-3d-server（NestJS 10 + Fastify 4 + Drizzle ORM + PostgreSQL 16 + MQTT/WS）提供统一鉴权、站区数据域隔离、乐观锁工程持久化、时序降采样与自定义 GLB 自动优化压缩，并支持无后端 local-mock 离线模式与 SCADA iframe 双向桥接。',
        metrics: [
          { value: '-58.2%', label: 'Draw Call (819 → 342)' },
          { value: '-74.9%', label: '目录接口 Gzip 压缩' },
          { value: '40 ms', label: '88 万行 24h 时序查询' },
          { value: '58 项', label: '写实 3D 资产 (manifest v8)' },
        ],
        architecture: {
          title: '全栈技术框架与分层架构',
          diagram: {
            src: '/projects/plant-station-3d/arch-fullstack.svg',
            alt: 'Plant Station 3D Studio 全栈系统分层架构图',
            caption: '前后端分层：React 18 + Three.js 命令式内核 · NestJS + Fastify + PG16 · 离线 Blender/KTX2/OSS 资产管线与关键实测指标',
          },
          layers: [
            {
              name: '前端视图与状态层',
              tech: 'React 18 · TypeScript · Vite 5 · Zustand 5 · Tailwind · ECharts 6',
              desc: '11 个控制台模块与 23 项 RBAC 权限码；4 态一体化工作台（模板/3D 搭建/24 列大屏/全屏演示）；7 个独立 Zustand Store + IndexedDB 本地草稿与 GLB 版本缓存；支持 remote-api / local-mock 双模与 SCADA iframe 嵌入。',
            },
            {
              name: '命令式 3D 渲染与协议内核',
              tech: 'Three.js 0.170 · AgX · KTX2Loader · MeshoptDecoder · GLSL',
              desc: '与 React 解耦的 60fps 渲染引擎：射线地面直拖、轴向磁吸、正交倒角布管与纯 GLSL 流向带、StaticBatchManager 自动合批、Copy-on-Write 材质共享、重型设备 2 级 LOD、零遍历 labelsHost 标牌投影与 ScadaBridge v1.0。',
            },
            {
              name: '后端服务与安全性能层',
              tech: 'NestJS 10 · Fastify 4 · Zod · OpenAPI 3.1 / Scalar · JWT',
              desc: '7 大业务模块覆盖 Auth/SSO、RBAC、Project 乐观锁（409）、Scene 发布快照、CardTemplate、Asset 与 Telemetry；集成 Brotli/Gzip、弱 ETag/304、限流保护、异步 bcrypt、Guard 缓存与 /health/ready 探针。',
            },
            {
              name: '时序遥测与双模存储层',
              tech: 'PostgreSQL 16 · Drizzle ORM · MQTT 5 · WebSocket',
              desc: '同一 StorageService 兼容 PostgreSQL（11 张表）与 Local-JSON 原子快照；MQTT 动态 Broker 接入与多设备拆解，WS 支持 30s 心跳、背压、?pointIds= 按需订阅与 COV 死区，库内使用 date_bin 降采样与 30 天滚动清理。',
            },
            {
              name: '离线资产与云端分发管线',
              tech: 'Blender 4.5 · Cycles AO · KTX2/Meshopt · Aliyun OSS · Nginx',
              desc: '35 类工业设备 + 21 款真兰燃气表完成 Cycles UVMap_AO 烘焙与零穿模校验；ETC1S/UASTC + Meshopt 压缩使显存直降 75%-85%；服务端上传自定义 GLB 自动执行 Meshopt 优化，静态资源通过阿里云 OSS 不可变直链托管并自动回退。',
            },
          ],
        },
        highlights: [
          {
            title: '3D 工艺搭建与写实 PBR 工作台',
            desc: '58 类资产拖拽入场，支持地面射线直拖、轴向磁吸、Q/W/E/R/P 变换、正交倒角布管（3 种流向 + 测点联动）、6 种可换肤厂房地坪与整站 .glb 导出。',
          },
          {
            title: '24 列低代码大屏与 SCADA 联动',
            desc: '基于 react-grid-layout 与 @dnd-kit 自由编排悬浮卡片与 9 类原子控件，空白区鼠标穿透直达底层 3D；支持免登录令牌预览、默认直连 MQTT 与 iframe 双向聚焦。',
          },
          {
            title: '全链路渲染与窄带加载优化',
            desc: '通过按材质合并散件、InstancedMesh 合批与单链防重入 rAF 大幅降低 Draw Call；结合 OSS 直链增量同步、Nginx 预压缩与登录页微缩工厂懒加载提升公网首屏速度。',
          },
          {
            title: '企业级后端与时序数据治理',
            desc: '覆盖 23 项权限码与站区数据域隔离、发布版本历史追溯、自定义 GLB 自动 Meshopt 压缩、PG16 date_bin 降采样查询、COV 心跳去重与 sys_media_files 缩略图自愈。',
          },
        ],
        gallery: [
          {
            src: '/projects/plant-station-3d/01-studio-3d.webp',
            title: '3D 工艺搭建工作台',
            caption: '左资产库、中 Three.js 实时画布、右属性与地坪检查器三栏协同，展示燃气输配调压撬、储罐、声光报警柱与正交工艺管网。',
          },
          {
            src: '/projects/plant-station-3d/02-present-twin.webp',
            title: '全屏数字孪生监视运行态',
            caption: '去掉编辑边栏后的只读监控态：实时压力/流量 ECharts 曲线、安全报警监控、厂站指标卡与底部多视角巡检书签联动运行。',
          },
          {
            src: '/projects/plant-station-3d/03-dashboard-24col.webp',
            title: '24 列自由栅格大屏编排模式',
            caption: '支持物料拖拽入卡、9 类原子控件配置、多套画布布局模板切换及点击 3D 设备联动专属详情卡片。',
          },
          {
            src: '/projects/plant-station-3d/04-assets-3d.webp',
            title: '58 类 3D 模型资产库（透明 WebP + 悬停自转）',
            caption: '涵盖调压计量撬、旋风分离器、安全切断阀、超声波/膜式/罗茨燃气表与装配产线，支持悬停 3D 自转与本地 .glb 导入预览。',
          },
          {
            src: '/projects/plant-station-3d/05-console-home.webp',
            title: '企业级控制台与 RBAC 工作空间',
            caption: '集厂站项目管理、已发布大屏中心、行业样板间、MQTT 订阅与 SCADA 联调中心、三栏图文手册及权限矩阵于一体。',
          },
          {
            src: '/projects/plant-station-3d/06-zenner-meters.webp',
            title: 'Blender 精细建模燃气表资产矩阵',
            caption: '内置 21 款真兰物联网燃气表、超声波表、工商业表与波纹管配件 .glb 资产（波纹管已归类管件与基建），贴合工业现场还原。',
          },
          {
            src: '/projects/plant-station-3d/arch-fullstack.svg',
            title: '全栈系统分层架构图',
            caption: '完整呈现前端 Studio、命令式 Three.js 内核、NestJS + Fastify 后端、PostgreSQL 16、MQTT/WS 遥测及离线资产/OSS 分发管线。',
          },
        ],
      },
    },
    en: {
      name: 'Plant Station 3D Studio · Full-Stack Industrial Digital Twin',
      summary:
        'Full-stack 3D industrial process low-code builder and dashboard platform (Studio frontend + NestJS backend + Blender/KTX2/OSS asset pipeline).',
      bullets: [
        '3D engine & perf: React 18 + decoupled Three.js core (AgX tone mapping, PCFShadowMap, StaticBatchManager InstancedMesh batching, 2-level LOD, zero-traversal labels, single-chain rAF); Draw Calls 819 → 342 (-58.2%)',
        'Assets & OSS pipeline: 58 catalog assets (35 industrial + 21 Zenner gas meters via Blender 4.5 & Cycles UVMap_AO), KTX2 (ETC1S/UASTC) + Meshopt (no Draco), 57 transparent WebP thumbnails (manifest v8), and incremental Aliyun OSS hosting with fallback',
        'Low-code dashboard & console: 24-col grid (react-grid-layout) + @dnd-kit + ECharts 6 with 9 atomic widgets, 4 themes (incl. Liquid Glass), 11-module / 23-permission RBAC console, 3-column docs, and SCADA iframe postMessage bridge',
        'Backend (plant-station-3d-server): NestJS 10 + Fastify 4 + Drizzle ORM + PostgreSQL 16 / Local-JSON dual storage; Brotli/Gzip (-74.9%), weak ETag/304, optimistic locking (409), OpenAPI 3.1 / Scalar docs, PG16 date_bin downsampling (880k rows 24h in 40ms), and auto Meshopt GLB optimization',
      ],
      showcase: {
        tagline: 'Browser-native 3D industrial composition, realistic PBR asset CDN, 24-col dashboards, and live MQTT telemetry',
        intro:
          'Plant Station 3D Studio is a full-stack low-code 3D digital twin platform for smart gas-meter manufacturing, pressure regulation stations, safety monitoring, water heat-exchange, and integrated energy stations. An imperative Three.js engine stays decoupled from React 18 state, backed by a Blender 4.5 + Cycles AO + KTX2/Meshopt asset pipeline and Aliyun OSS hosting, plus plant-station-3d-server (NestJS 10, Fastify 4, Drizzle, PostgreSQL 16, MQTT/WS) with offline local-mock mode and SCADA iframe integration.',
        metrics: [
          { value: '-58.2%', label: 'Draw Calls (819 → 342)' },
          { value: '-74.9%', label: 'Catalog Gzip payload' },
          { value: '40 ms', label: '24h query on 880k rows' },
          { value: '58', label: 'Realistic 3D assets (v8)' },
        ],
        architecture: {
          title: 'Framework & Layered Architecture',
          diagram: {
            src: '/projects/plant-station-3d/arch-fullstack.svg',
            alt: 'Plant Station 3D Studio full-stack architecture diagram',
            caption: 'Full-stack blueprint covering React 18 + Three.js core, NestJS + Fastify + PG16 server, MQTT/WS telemetry, and offline Blender/KTX2/OSS pipeline.',
          },
          layers: [
            {
              name: 'Frontend UI & State Layer',
              tech: 'React 18 · TypeScript · Vite 5 · Zustand 5 · Tailwind · ECharts 6',
              desc: '11-module / 23-permission RBAC console, 4-mode workbench, 7 Zustand stores with IndexedDB draft & GLB caching, remote-api / local-mock dual mode, and SCADA iframe embedding.',
            },
            {
              name: 'Imperative 3D & Protocol Core',
              tech: 'Three.js 0.170 · AgX · KTX2Loader · MeshoptDecoder · GLSL',
              desc: 'Decoupled 60fps loop with ground dragging, axis snap, chamfered orthogonal piping & GLSL flow strips, InstancedMesh batching, Copy-on-Write materials, 2-level LOD, zero-traversal labels, and ScadaBridge v1.0.',
            },
            {
              name: 'Backend API & Security Layer',
              tech: 'NestJS 10 · Fastify 4 · Zod · OpenAPI 3.1 / Scalar · JWT',
              desc: '7 domain modules with Brotli/Gzip, weak ETag/304, rate limiting, optimistic locking (409), async bcrypt, Guard caching, station-scope isolation, and /health/ready probes.',
            },
            {
              name: 'Telemetry & Dual-Mode Storage',
              tech: 'PostgreSQL 16 · Drizzle ORM · MQTT 5 · WebSocket',
              desc: 'Unified StorageService supporting 11-table PostgreSQL or atomic local-json snapshots; dynamic MQTT Broker config, WS heartbeat/backpressure/?pointIds= filtering, COV deduplication, PG16 date_bin downsampling, and 30-day rolling cleanup.',
            },
            {
              name: 'Offline Asset & OSS CDN Pipeline',
              tech: 'Blender 4.5 · Cycles AO · KTX2/Meshopt · Aliyun OSS · Nginx',
              desc: '35 industrial + 21 Zenner gas-meter GLBs with baked UVMap_AO and zero-clipping audits; ETC1S/UASTC + Meshopt reduces VRAM by 75–85%; server auto-optimizes uploaded GLBs and syncs immutable assets to Aliyun OSS with automatic fallback.',
            },
          ],
        },
        highlights: [
          {
            title: '3D Process Studio Workbench',
            desc: 'Drag in 58 assets with raycast ground dragging, axis snapping, Q/W/E/R/P transforms, chamfered orthogonal piping (3 flow modes + point binding), 6 swappable floors, and .glb export.',
          },
          {
            title: '24-Column Dashboard & SCADA Bridge',
            desc: 'Floating overlay cards built on react-grid-layout and @dnd-kit with 9 atomic widgets and live ECharts curves; empty regions pass events straight through to 3D orbit/picking.',
          },
          {
            title: 'Render & Narrowband Optimization',
            desc: 'Material merging, InstancedMesh batching, and single-chain rAF cut Draw Calls in half; OSS CDN hosting, Nginx pre-compression, and lazy login 3D scene speed up initial loads.',
          },
          {
            title: 'Enterprise Backend & Time-Series',
            desc: '23 RBAC permissions, versioned scene releases, auto Meshopt GLB optimization, PG16 date_bin downsampling, COV write deduplication, and DB-backed media self-healing.',
          },
        ],
        gallery: [
          {
            src: '/projects/plant-station-3d/01-studio-3d.webp',
            title: '3D Process Studio Workbench',
            caption: 'Asset library, Three.js viewport, and contextual inspector showing a gas pressure-regulating skid, buffer tank, alarm beacon, and orthogonal piping.',
          },
          {
            src: '/projects/plant-station-3d/02-present-twin.webp',
            title: 'Fullscreen Digital Twin Runtime',
            caption: 'Clean read-only monitoring view with live ECharts pressure/flow curves, gas-leak alarms, KPI cards, and bottom camera bookmarks.',
          },
          {
            src: '/projects/plant-station-3d/03-dashboard-24col.webp',
            title: '24-Column Dashboard Composer',
            caption: 'Drag-and-drop atomic widgets, template presets, and bidirectional click binding between 3D equipment tags and detail cards.',
          },
          {
            src: '/projects/plant-station-3d/04-assets-3d.webp',
            title: '58-Asset 3D Library (WebP + Hover Spin)',
            caption: 'Covers metering skids, cyclone separators, shut-off valves, ultrasonic/membrane/roots meters, and robotic lines with hover turntable previews.',
          },
          {
            src: '/projects/plant-station-3d/05-console-home.webp',
            title: 'Enterprise Console & RBAC Workspace',
            caption: 'Unified hub for station projects, published releases, industry presets, MQTT subscriptions, SCADA integration, docs, and permissions.',
          },
          {
            src: '/projects/plant-station-3d/06-zenner-meters.webp',
            title: 'Blender-Crafted Zenner Gas Meter Models',
            caption: '21 custom-modeled Zenner smart NB-IoT, ultrasonic, commercial meters, and corrugated hose fittings.',
          },
          {
            src: '/projects/plant-station-3d/arch-fullstack.svg',
            title: 'Full-Stack Architecture Diagram',
            caption: 'End-to-end overview spanning Studio frontend, Three.js engine, NestJS + Fastify backend, PG16, MQTT/WS telemetry, and OSS asset pipeline.',
          },
        ],
      },
    },
  },
  {
    id: 'git-branch-studio',
    period: '2026.12',
    repo: 'https://github.com/vaezxw/git-branch-studio',
    download: 'https://github.com/vaezxw/git-branch-studio/releases',
    tech: ['tauri', 'rust', 'react', 'ts', 'vite', 'tailwindcss', 'zustand', 'xyflow', 'git', 'mcp'],
    zh: {
      name: 'Git Branch Studio v1.0.0 · 多仓治理与发布管控台',
      summary:
        '「一核、双通道、多形态」多仓库 Git 分支治理、跨仓发布管控与提交度量工作台：同时提供 Tauri v2 桌面端、Cursor/VS Code 扩展（.vsix）与多 AI 平台 MCP 引擎。',
      bullets: [
        '共享核心架构：Cargo Workspace 拆分 gbs-core（Rust/tokio 原生 Git CLI、跨进程写锁、隔离 Worktree、notify v8、keyring）与单文件 gbs-cli（mcp/rpc/setup/check-cmd/upgrade/doctor/open）',
        '发布大师跨仓管控（v1.0.0）：显式发布单模型、4 层跨仓关联（联动建分支/智能发现/手动补绑/游离分支雷达）、跨需求重叠文件预警、一键合测与按序合并 + 快照回滚',
        '提交统计与热力图（v1.0.0）：6 大 KPI、锁文件噪音过滤、3 套纯同色系色盘、作者别名归并、成员×仓库活跃矩阵，导出 Excel 直开 CSV / Markdown / 可打印 HTML 单页报告',
        '双视图工作台与 AI 生态：树形 DAG + Hunk 暂存 + 提交防呆体检 + 泳道流向拦截 + 三路冲突/Reflog/Rebase/Bisect；15 个 gbs_* MCP 工具与 MCP Apps (SEP-1865) 接入 Antigravity / Cursor / Codex / WorkBuddy',
      ],
      showcase: {
        tagline: '一核双通道多形态：桌面端 × IDE 扩展 × AI MCP 引擎，打通分支规范、跨仓发布与提交度量全链路',
        intro:
          'Git Branch Studio v1.0.0 是一套面向多项目并行研发团队的 Git 分支治理与发布管控工作台，采用 Rust Cargo Workspace（gbs-core + gbs-cli + src-tauri）结合 React 19 统一视图层构建。一套前端 UI 通过 TransportAdapter 同时驱动 Tauri v2 桌面客户端、Cursor / VS Code / Windsurf / Trae 可视化扩展（.vsix）以及多 AI 平台 MCP Apps（SEP-1865）面板，重磅内置「发布大师」跨仓管控台、「提交统计」代码热力图报表中心与 Git 进阶急救工具箱。',
        metrics: [
          { value: 'v1.0.0', label: '正式发布（桌面/扩展/CLI）' },
          { value: '15 个', label: 'gbs_* MCP 治理工具' },
          { value: '4+ 平台', label: 'Antigravity/Cursor/Codex 等' },
          { value: '3 种形态', label: 'Tauri / .vsix / MCP App' },
        ],
        architecture: {
          title: '「一核、双通道、多形态」技术架构',
          diagram: {
            src: '/projects/git-branch-studio/arch-workspace.svg',
            alt: 'Git Branch Studio v1.0.0 一核双通道多形态架构图',
            caption: '统一前端视图层通过 TransportAdapter 适配 Tauri IPC、VS Code Webview RPC 与 MCP App，底层共享 Rust gbs-core 引擎。',
          },
          layers: [
            {
              name: '统一前端视图层 (src/)',
              tech: 'React 19 · TypeScript · Vite 6 · Tailwind v4 · Zustand v5 · @xyflow/react v12',
              desc: '融合树形 DAG 工作台、业务泳道画布、发布大师跨仓管控、提交热力图统计、Hotfix 追踪与双栏图文操作手册（13 章 9 张图解）；支持浅色/深色/系统/液态玻璃 4 套主题与 Ctrl+K 命令面板。',
            },
            {
              name: '统一传输抽象 (TransportAdapter)',
              tech: 'Tauri invoke · Webview postMessage · @modelcontextprotocol/ext-apps',
              desc: '屏蔽宿主差异，让同一套 React 工作台代码零分叉运行于桌面端、IDE 侧边栏/编辑区与 Antigravity MCP App (SEP-1865) 交互面板，并支持将冲突文件反向交给 AI 协助解冲突。',
            },
            {
              name: '三大交付形态与自动升级',
              tech: 'Tauri v2 (.exe/.msi) · VS Code Extension (.vsix) · gbs-cli 单文件二进制',
              desc: '桌面端支持 Ed25519 验签在线更新与 gbs:// 深度链接；扩展托管 gbs rpc 子进程并支持 Open VSX/Marketplace 升级；CLI 提供 gbs setup 一键探测配置与 PreToolUse 高危命令拦截。',
            },
            {
              name: '共享核心引擎 (crates/gbs-core)',
              tech: 'Rust · tokio · notify v8 · keyring · reqwest (native-TLS)',
              desc: '无黑框异步调度原生 Git CLI（注入 LC_ALL=C），按仓写锁隔离；封装 merge-tree 无感预检、临时 Worktree、Patch-ID 漏合分析、跨仓发布发现、并发提交统计、refs/gbs-backup/* 快照与 GitLab/GitHub 对接。',
            },
          ],
        },
        highlights: [
          {
            title: '发布大师 · 跨仓需求管控台',
            desc: '显式发布单支持各仓独立源/目标分支；4 层关联策略（联动建分支/智能发现/手动补绑/游离分支雷达）与跨需求重叠文件预警，一键合测与按序合并自动留存可回滚快照并输出发版通告。',
          },
          {
            title: '提交统计 · 热力图与报表中心',
            desc: '一次扫描前端毫秒级过滤 6 大 KPI 与锁文件噪音；支持经典绿/科技蓝/火焰暖红 3 套同色系色盘、日期下钻、作者别名归并、成员×仓库矩阵，导出 UTF-8 BOM CSV、Markdown 与可打印 HTML/PDF 报告。',
          },
          {
            title: '泳道规范拦截 & 急救工具箱',
            desc: '基于 .git-workflow.json 严禁 test 反向污染主干/开发线；树形工作台支持 Hunk 级暂存与提交前敏感信息防呆体检；内置三路冲突解决器、Reflog 时光机、交互式 Rebase、Bisect 与并行 Worktree。',
          },
          {
            title: '多 AI 平台 MCP / 扩展双栖生态',
            desc: '内置 15 个 gbs_* MCP 工具与 gbs check-cmd 高危命令前置守卫，避免 AI 在终端误执行 force push 或合并 test；Token 加密存系统凭据管理器，GitHub Actions 自动发布签名包。',
          },
        ],
        gallery: [
          {
            src: '/projects/git-branch-studio/01-swimlane-canvas.webp',
            title: '业务泳道拓扑画布与流向拦截',
            caption: '按生产主干、发版封版、集成测试、迭代修复与客户定制自动分泳道；支持拖线无感冲突预检、右侧提交与改动抽屉及 MR/CI 状态角标。',
          },
          {
            src: '/projects/git-branch-studio/02-tree-workbench.webp',
            title: '树形列表工作台与 SVG 多轨 DAG 图谱',
            caption: '左栏区分本地/远端/Tag/Stash 及待推拉计数，右上渲染全仓彩色轨线，右下支持统一/分栏双模 Diff、Hunk 级暂存与提交防呆体检。',
          },
          {
            src: '/projects/git-branch-studio/03-hotfix-tracker.webp',
            title: 'Hotfix 补丁漏合追踪与批量回流中心',
            caption: '基于 Git Patch-ID 自动识别遗漏热修复的目标分支（release / custom 等），勾选后可在隔离 Worktree 一键批量 cherry-pick 并推送提 MR。',
          },
          {
            src: '/projects/git-branch-studio/04-multi-repo-overview.webp',
            title: '多仓库总览看板与项目分组',
            caption: '按业务线分组管理多项目仓库，实时展示当前分支、未提交改动、Hotfix 缺口，联动发布大师与跨仓提交统计报表中心。',
          },
          {
            src: '/projects/git-branch-studio/05-home-liquid-glass.webp',
            title: '液态玻璃主题首页与演示入口',
            caption: '支持浅色、深色、跟随系统与液态玻璃四套外观及自定义强调色，内置版本在线检查更新、双栏图文手册与一键卸载。',
          },
          {
            src: '/projects/git-branch-studio/arch-workspace.svg',
            title: '「一核、双通道、多形态」架构图',
            caption: '展示 gbs-core Rust 内核、gbs-cli 单文件引擎、TransportAdapter 与桌面端 / IDE 扩展 / AI 平台 MCP Apps 的协同关系。',
          },
        ],
      },
    },
    en: {
      name: 'Git Branch Studio v1.0.0 · Multi-Repo Governance & Release',
      summary:
        'One-core, dual-channel, multi-form Git branch governance, cross-repo release orchestration, and commit analytics workbench (Tauri v2 desktop + VS Code/Cursor .vsix + AI MCP Apps).',
      bullets: [
        'Shared Rust core: Cargo Workspace splitting gbs-core (tokio Git CLI, per-repo write locks, isolated Worktrees, notify v8, keyring) and single-binary gbs-cli (mcp/rpc/setup/check-cmd/upgrade/doctor/open)',
        'Release Master (v1.0.0): explicit release plans across repos with different base/target branches, 4-layer discovery (linked creation / smart match / manual bind / orphan radar), overlapping-file warnings, ordered merges & rollback snapshots',
        'Commit Analytics & Heatmap (v1.0.0): 6 KPIs, lockfile noise exclusion, 3 monochromatic palettes, author alias merging, member×repo matrix, and UTF-8 BOM CSV / Markdown / printable HTML-PDF report exports',
        'Dual workbench & AI ecosystem: SVG DAG, Hunk staging, pre-commit safety checks, swimlane guardrails, 3-way conflict / Reflog / Rebase / Bisect toolbox, plus 15 gbs_* MCP tools & MCP Apps (SEP-1865) for Antigravity, Cursor, Codex, and WorkBuddy',
      ],
      showcase: {
        tagline: 'One Rust core powering desktop, IDE extensions, and AI MCP Apps for branch rules, releases & metrics',
        intro:
          'Git Branch Studio v1.0.0 is a multi-repo Git governance and release management workbench built as a Rust Cargo Workspace (gbs-core + gbs-cli + src-tauri) paired with a shared React 19 UI. Via TransportAdapter, one codebase drives a Tauri v2 desktop app, a VS Code / Cursor / Windsurf / Trae extension (.vsix), and multi-platform AI MCP Apps (SEP-1865)—shipping Release Master, commit heatmap analytics, and an advanced Git rescue toolbox.',
        metrics: [
          { value: 'v1.0.0', label: 'Desktop / .vsix / CLI release' },
          { value: '15', label: 'gbs_* MCP governance tools' },
          { value: '4+ AI', label: 'Antigravity/Cursor/Codex/etc.' },
          { value: '3 Forms', label: 'Tauri / Extension / MCP App' },
        ],
        architecture: {
          title: 'One-Core, Dual-Channel, Multi-Form Architecture',
          diagram: {
            src: '/projects/git-branch-studio/arch-workspace.svg',
            alt: 'Git Branch Studio v1.0.0 architecture diagram',
            caption: 'Shared React 19 UI routed via TransportAdapter across Tauri IPC, VS Code Webview RPC, and MCP Apps over a single Rust gbs-core engine.',
          },
          layers: [
            {
              name: 'Shared Frontend UI (src/)',
              tech: 'React 19 · TypeScript · Vite 6 · Tailwind v4 · Zustand v5 · @xyflow/react v12',
              desc: 'Unifies tree DAG workbench, swimlane canvas, Release Master, commit heatmaps, hotfix tracker, and a 13-chapter visual manual with 4 themes (incl. Liquid Glass) and Ctrl+K command palette.',
            },
            {
              name: 'Transport Abstraction',
              tech: 'Tauri invoke · Webview postMessage · @modelcontextprotocol/ext-apps',
              desc: 'Decouples UI from host runtimes so one React bundle powers desktop, IDE sidebars, and Antigravity MCP Apps (SEP-1865)—even handing conflict files directly back to AI agents.',
            },
            {
              name: '3 Delivery Forms & Auto-Update',
              tech: 'Tauri v2 (.exe/.msi) · VS Code Extension (.vsix) · gbs-cli binary',
              desc: 'Ships Ed25519-signed desktop updates & gbs:// deep links, extension-managed gbs rpc subprocesses, and gbs setup / PreToolUse command guardrails.',
            },
            {
              name: 'Core Rust Engine (crates/gbs-core)',
              tech: 'Rust · tokio · notify v8 · keyring · reqwest (native-TLS)',
              desc: 'Windowless async Git CLI orchestration (LC_ALL=C) with per-repo write locks, merge-tree preflight, Worktree isolation, Patch-ID backfill, release discovery, parallel stats, backup refs, and GitLab/GitHub APIs.',
            },
          ],
        },
        highlights: [
          {
            title: 'Release Master Cross-Repo Control',
            desc: 'Explicit release plans support per-repo source/target branches, 4-layer discovery & orphan branch radar, overlap warnings, safe test rebuilds, ordered merges with backup refs, and Markdown release notes.',
          },
          {
            title: 'Commit Heatmap & Reports',
            desc: '6 KPIs with lockfile noise filtering, 3 color palettes, day-level drilldown, author alias merging, member×repo matrix, and Excel-ready CSV / Markdown / printable HTML-PDF exports.',
          },
          {
            title: 'Swimlane Rules & Rescue Toolbox',
            desc: 'Blocks forbidden merges (like test -> main) via .git-workflow.json; offers Hunk staging, pre-commit secret/debug lint, 3-way conflict resolver, Reflog, interactive Rebase, Bisect, and Worktrees.',
          },
          {
            title: 'AI Platform MCP Ecosystem',
            desc: '15 gbs_* MCP tools plus gbs check-cmd PreToolUse guard stop AI agents from running destructive Git commands; tokens stay in OS Credential Manager with CI-signed GitHub releases.',
          },
        ],
        gallery: [
          {
            src: '/projects/git-branch-studio/01-swimlane-canvas.webp',
            title: 'Workflow Swimlane Canvas & Guardrails',
            caption: 'Visualizes main, release, integration, feature/hotfix, and customer lanes with drag-to-merge conflict preflight, commit drawer, and live MR/CI badges.',
          },
          {
            src: '/projects/git-branch-studio/02-tree-workbench.webp',
            title: 'Tree Workbench & Multi-Lane SVG DAG Graph',
            caption: 'Local/remote/tag/stash trees, colored SVG commit graph, dual-mode Diff viewer, Hunk staging, and pre-commit safety checks.',
          },
          {
            src: '/projects/git-branch-studio/03-hotfix-tracker.webp',
            title: 'Hotfix Patch-ID Tracker & Batch Backfill',
            caption: 'Detects unmerged hotfix patches across release and customer branches and executes isolated Worktree batch cherry-picks in one click.',
          },
          {
            src: '/projects/git-branch-studio/04-multi-repo-overview.webp',
            title: 'Multi-Repo Overview & Project Groups',
            caption: 'Monitors branch states, dirty edits, and hotfix gaps across grouped repos, linked directly with Release Master and commit analytics.',
          },
          {
            src: '/projects/git-branch-studio/05-home-liquid-glass.webp',
            title: 'Liquid Glass Home & Theme Engine',
            caption: 'Light, dark, system, and Liquid Glass themes with custom accent colors, signed auto-updater, visual docs, and built-in uninstaller.',
          },
          {
            src: '/projects/git-branch-studio/arch-workspace.svg',
            title: 'One-Core, Dual-Channel, Multi-Form Diagram',
            caption: 'Architecture mapping gbs-core, gbs-cli, TransportAdapter, desktop app, IDE extension, and AI MCP Apps.',
          },
        ],
      },
    },
  },
  {
    id: 'mts-test-platform',
    period: '2026.12',
    tech: [
      'vue3',
      'ts',
      'vite',
      'pinia',
      'element-plus',
      'unocss',
      'echarts',
      'scss',
      'jenkins',
    ],
    zh: {
      name: 'MTS · 远传通讯测试平台',
      summary:
        '面向 NB-IoT 水表、工商业燃气表、流量计及通讯模组研发测试的内部联调与协议验证平台：将客户定制协议联调重心前移至公司内部闭环，支持独立部署与微前端嵌入双形态。',
      bullets: [
        '技术底座与双形态：Vue 3 + TypeScript + Vite 4 + Pinia + Element Plus + UnoCSS + Sass；支持 4 套语义主题（含浅蓝白 Liquid Glass / 深色模式）及 ?embed=1 / iframe / micro-app 自动无壳嵌入主平台',
        '协议资产化与编解码引擎：1:N 项目协议独立草稿绑定、冻结防篡改生命周期；内置 TS 协议编解码引擎（嵌套/循环/位域/CRC16/SUM）、可视化上下行帧架构蓝图与多 Sheet XLSX 解析导出',
        '单表联调与分层密钥：2×2 独立设备详情工作台（动态表单组装下行 + 实时 HEX 报文 + 三层拆帧解析）；Web Crypto（PBKDF2/SHA-256/AES-GCM）托管密钥，遵循「单设备独立密钥 > 协议默认密钥」',
        '多通道对接与权限审计：已对接测试环境后端接口（14 个 API 模块）；覆盖电信 AEP / 移动 OneNET / 华为云 IoTDA / 联通雁飞及 TCP/UDP/MQTT 网关（拆分 AppKey/AppSecret/MasterKey），3 内置角色并集权限、项目级隔离与 6 维操作审计',
      ],
      showcase: {
        tagline: '协议资产化 × 三层拆帧解析 × 分层密钥托管，使客户侧联调由反复试错降为 1 次最终确证',
        intro:
          'MTS（Meter Testing System）远传通讯测试平台面向水表、燃气表、流量计与通讯模组研发测试团队，围绕「项目与协议 → 设备台账与 2×2 详情 → 无线任务 / 数据查看 / 报文调试 → 差分升级 (OTA) → 系统权限审计」构建全链路内部联调闭环。工程采用与主平台同代的技术栈与命名空间目录隔离，既可独立运行（已完成测试环境后端接口联调），也可通过 useAppEmbed 无壳嵌入主平台或零重写整体迁入。',
        metrics: [
          { value: '7 大通道', label: 'AEP/OneNET/IoTDA/TCP 等' },
          { value: '14 模块', label: 'REST API 接口对接层' },
          { value: '4 套主题', label: 'Liquid Glass + 深色切换' },
          { value: '3 层解析', label: '帧结构 / 业务层 / 语义层' },
        ],
        architecture: {
          title: '技术框架与系统分层架构',
          diagram: {
            src: '/projects/mts-test-platform/arch-mts.svg',
            alt: 'MTS 远传通讯测试平台技术框架与架构图',
            caption: 'Vue 3 + TS + Pinia + Element Plus + UnoCSS 技术底座，涵盖双形态外壳、内置协议/加密/XLSX 引擎与 7 大生产通讯方式接入。',
          },
          layers: [
            {
              name: '运行形态与集成外壳',
              tech: 'App Shell · useAppEmbed · TagsView · QueryFilterLayout',
              desc: '独立模式提供 225px/68px 侧栏与 50px 毛玻璃顶栏内嵌多页签、当前项目上下文卡片及 4 套语义主题；检测到 ?embed=1 / iframe / micro-app 自动切换无壳嵌入模式，并支持目录零重写迁入企业主平台。',
            },
            {
              name: '业务视图与公共组件层',
              tech: 'Vue 3 · Element Plus · UnoCSS · CodeMirror · ECharts · Lucide',
              desc: '收口首期 8 项业务导航与 6 项系统管理模块，采用吸顶 Tab Hub 聚合协议配置、设备管理、报文调试与差分升级；封装 FrameSchemaDrawer、ProtocolDynamicForm、FrameTreeTable、DeviceDetailPanel 与全局拖拽列宽/持久化抽屉宽度。',
            },
            {
              name: '核心领域与安全引擎层',
              tech: 'TypeScript · Web Crypto API · xlsx · Pinia',
              desc: '纯 TS 实现嵌套/循环/位域/CRC16/SUM 编解码引擎、标准水表协议 V2 模板、多 Sheet Excel 解析与版本 diff；基于 PBKDF2 / SHA-256 / AES-GCM 实现分层通信密钥托管；auth-adapter 支持多角色并集与项目级隔离。',
            },
            {
              name: '接口适配与多通道对接层',
              tech: 'Axios · 14 API 模块 · AEP / OneNET / IoTDA / 雁飞 / TCP / UDP / MQTT',
              desc: '覆盖认证、组织、产品线、项目、协议、设备、通讯方式、无线任务、报文流水、编解码、差分升级与文件模块，已对接测试环境后端；通讯配置拆分 AppKey / AppSecret / MasterKey，脱敏展示并写入审计。',
            },
          ],
        },
        highlights: [
          {
            title: '受控协议库与 1:N 版本管理',
            desc: '按水表/气表产品线隔离标准协议库，绑定到项目自动复制为独立草稿微调，支持新建协议向导与多 Sheet XLSX 导入导出；冻结锁定后不可篡改，确保历史报文可追溯。',
          },
          {
            title: '可视化帧架构与三层拆帧解析',
            desc: '支持可变帧长、上下行独立帧结构与逐字段定义，涵盖命令字典与上报 TLV Tag 数据块；报文解析按「帧结构层 → 业务协议层 → 业务语义层」树形展开并高亮校验异常。',
          },
          {
            title: '2×2 设备详情与分层密钥',
            desc: '点击台账表号进入单表联调舱：动态根据协议命令生成下行表单、实时回显 TX/RX HEX 流水，支持 NB/4G（IMEI）与 TCP/UDP 动态校验及「设备独立密钥 > 协议默认密钥」优先读取。',
          },
          {
            title: '差分升级 (OTA) 与 RBAC 审计',
            desc: '支持 .zip/.bin/.mcu 升级包 SHA-256 校验、兼容性筛选与固件版本回读；内置开发/测试/管理员 3 角色（多角色并集 + 菜单权限树动态联动）、项目成员隔离与 6 维操作审计。',
          },
        ],
        gallery: [
          {
            src: '/projects/mts-test-platform/01-mts-workbench.svg',
            title: '工作台与多主题导航框架示意',
            caption: '复刻真实工程布局：225px 侧栏内置当前项目上下文卡片、50px 毛玻璃顶栏内嵌 TagsView、Liquid Glass 浅蓝白配色、核心指标与无线任务 HEX 展开行（概念脱敏示意）。',
          },
          {
            src: '/projects/mts-test-platform/02-mts-protocol-engine.svg',
            title: '协议 1:N 绑定、帧架构与三层解析流',
            caption: '展示从标准协议库派生独立草稿到冻结归档的完整生命周期、逐字段可变帧长蓝图以及 Raw Frame → Decrypted → Human Value 三层解析机制。',
          },
          {
            src: '/projects/mts-test-platform/03-mts-device-debug.svg',
            title: '2×2 独立设备详情与 OTA 差分升级闭环',
            caption: '涵盖设备接入与分层密钥配置、实时加密/解密 HEX 报文流水、ProtocolDynamicForm 动态组装下行表单以及差分包校验回读流程。',
          },
          {
            src: '/projects/mts-test-platform/arch-mts.svg',
            title: '前端技术框架与分层架构图',
            caption: '呈现独立/微前端嵌入双形态外壳、业务 Hub 与公共组件、纯 TS 协议与加密引擎、14 个 REST API 模块及 7 大生产通讯通道对接关系。',
          },
        ],
      },
    },
    en: {
      name: 'MTS · Remote Metering Test Platform',
      summary:
        'Internal protocol debugging & automated verification platform for NB-IoT water meters, ultrasonic gas meters, flow meters, and comm modules — supporting standalone and micro-app embedding.',
      bullets: [
        'Stack & dual shell: Vue 3 + TypeScript + Vite 4 + Pinia + Element Plus + UnoCSS + Sass; 4 semantic themes (incl. Liquid Glass / dark) and automatic chromeless ?embed=1 / iframe / micro-app mode',
        'Protocol engine & lifecycle: 1:N project protocol drafts with freeze/archive locking, TS codec engine (nested/loop/bitfield/CRC16/SUM), visual uplink/downlink frame schema editor, and multi-sheet XLSX import/export',
        'Single-meter workbench & keys: 2×2 device detail view (dynamic downlink form + live HEX logs + 3-layer frame decoder); Web Crypto (PBKDF2/SHA-256/AES-GCM) vault with device-key override > protocol default key',
        'Multi-channel & RBAC: wired to test-env backend APIs (14 modules); supports AEP, OneNET, Huawei IoTDA, Unicom, and TCP/UDP/MQTT gateways (split AppKey/AppSecret/MasterKey), union multi-role RBAC, project isolation & 6-dim audit logs',
      ],
      showcase: {
        tagline: 'Protocol assetization × 3-layer HEX decoding × tiered key vault — turning repeated field debugging into 1 final check',
        intro:
          'MTS (Meter Testing System) serves R&D and QA teams working on smart water meters, gas meters, and communication modules. It builds an end-to-end internal loop spanning projects & protocols, device ledgers & 2×2 debugging workbenches, wireless tasks, 3-layer packet inspection, MCU differential OTA upgrades, and RBAC auditing. Built with strict namespace isolation, it runs standalone against test backend APIs or embeds chromelessly into the host enterprise platform.',
        metrics: [
          { value: '7 Channels', label: 'AEP/OneNET/IoTDA/TCP etc.' },
          { value: '14 Modules', label: 'REST API integration layer' },
          { value: '4 Themes', label: 'Liquid Glass + Dark mode' },
          { value: '3 Layers', label: 'Frame / Protocol / Semantic' },
        ],
        architecture: {
          title: 'Framework & Layered Architecture',
          diagram: {
            src: '/projects/mts-test-platform/arch-mts.svg',
            alt: 'MTS Remote Metering Test Platform architecture diagram',
            caption: 'Vue 3 + TS + Pinia + Element Plus + UnoCSS architecture across dual shells, protocol/crypto/XLSX engines, and 7 production comm channels.',
          },
          layers: [
            {
              name: 'Dual Runtime Shell',
              tech: 'App Shell · useAppEmbed · TagsView · QueryFilterLayout',
              desc: 'Standalone mode delivers a 225px/68px sidebar, 50px frosted topbar with embedded TagsView, project context card, and 4 themes; switches to chromeless embed mode under ?embed=1 / iframe / micro-app.',
            },
            {
              name: 'Business Views & Components',
              tech: 'Vue 3 · Element Plus · UnoCSS · CodeMirror · ECharts · Lucide',
              desc: '8 core business menus + 6 system modules organized via sticky Tab Hubs; includes FrameSchemaDrawer, ProtocolDynamicForm, FrameTreeTable, DeviceDetailPanel, resizable tables, and synced drawer widths.',
            },
            {
              name: 'Domain & Crypto Engines',
              tech: 'TypeScript · Web Crypto API · xlsx · Pinia',
              desc: 'Pure TS codec engine for nested/loop/bitfield/CRC16/SUM frames, standard meter protocol V2 template, multi-sheet XLSX parser & diff; PBKDF2/SHA-256/AES-GCM key vault and union-role auth adapter.',
            },
            {
              name: 'API & Multi-Channel Layer',
              tech: 'Axios · 14 API modules · AEP / OneNET / IoTDA / TCP / UDP / MQTT',
              desc: 'Covers auth, org, product lines, projects, protocols, devices, comm channels, wireless tasks, packets, codecs, OTA upgrades, and files—splitting AppKey, AppSecret, and MasterKey securely.',
            },
          ],
        },
        highlights: [
          {
            title: 'Controlled 1:N Protocol Library',
            desc: 'Product-line isolated standard library clones into project-specific drafts with a creation wizard and multi-sheet XLSX I/O; frozen versions lock down for full historical traceability.',
          },
          {
            title: 'Visual Frame Schema & 3-Layer Parser',
            desc: 'Variable-length uplink/downlink blueprints with command dictionaries and TLV report tags; tree parser decodes Raw Frame → Decrypted Protocol → Human Semantic Values with checksum highlights.',
          },
          {
            title: '2×2 Device Workbench & Tiered Keys',
            desc: 'Dynamic command forms assemble downlink HEX alongside live TX/RX logs, enforcing NB/4G IMEI or TCP/UDP rules and resolving device-level keys over protocol defaults.',
          },
          {
            title: 'Differential OTA & 6-Dim Audit',
            desc: 'Verifies .zip/.bin/.mcu packages with SHA-256, tracks upgrade tasks and firmware readbacks, and enforces union multi-role RBAC with project-level isolation and 6-dimension audit logs.',
          },
        ],
        gallery: [
          {
            src: '/projects/mts-test-platform/01-mts-workbench.svg',
            title: 'Workbench & Multi-Theme Shell Overview',
            caption: 'Reflects the real Liquid Glass layout: 225px sidebar with project context card, 50px frosted topbar with TagsView, KPIs, and expandable HEX rows (desensitized concept view).',
          },
          {
            src: '/projects/mts-test-platform/02-mts-protocol-engine.svg',
            title: '1:N Protocol Binding & 3-Layer Decoding',
            caption: 'Illustrates draft-to-freeze lifecycle, variable-length field blueprint, and Raw Frame → Decrypted → Human Value parsing.',
          },
          {
            src: '/projects/mts-test-platform/03-mts-device-debug.svg',
            title: '2×2 Device Detail & Differential OTA Loop',
            caption: 'Combines comm access & tiered key config, live TX/RX HEX logs, ProtocolDynamicForm assembler, and SHA-256 OTA verification.',
          },
          {
            src: '/projects/mts-test-platform/arch-mts.svg',
            title: 'Frontend Framework & Architecture Diagram',
            caption: 'Maps dual runtime shells, business hubs, pure TS protocol/crypto engines, 14 REST API modules, and 7 production comm gateways.',
          },
        ],
      },
    },
  },
  {
    id: 'davflare',
    period: '2026.09',
    url: 'https://davflare-8fq.pages.dev',
    repo: 'https://github.com/vaezxw/davflare',
    tech: ['react', 'ts', 'vite', 'mui', 'pages', 'r2'],
    zh: {
      name: 'Davflare · 个人网盘',
      summary:
        '基于 Cloudflare Pages + R2 的免费个人网盘：Web 管理、WebDAV、图床与静态站、多账号隔离与账号管理页。',
      bullets: [
        '前端 React + TypeScript + Vite + MUI；后端 Pages Functions 直连 R2，零传统服务器',
        'WebDAV Class 1/2、分块上传与缩略图、分享链接 / 回收站、API Key 与 MCP（约 25 个工具）',
        '多用户：改密、管理员建号、家目录隔离；账号页懒加载目录树（数量 / 总大小）与头像（预设 + 上传）',
        '独立图床域名、功能开关可热关入口；附 CLI 与 Chrome 扩展；源码 fork 自开源 Davflare 并持续自用增强',
      ],
      showcase: {
        tagline: 'Cloudflare Pages + R2 驱动的个人云盘、图床、WebDAV 与书签工作区一体化站点',
        intro:
          'Davflare 基于 Cloudflare Pages Functions 直连 R2 对象存储构建，无需购买传统服务器即可拥有个人私有网盘、独立图床域名、WebDAV 挂载与静态站托管能力。在开源版基础上持续自用增强，加入了多账号家目录隔离、懒加载目录统计、可热开关的功能模块以及配套的浏览器书签库与 Chrome 扩展。',
        highlights: [
          {
            title: 'Web 网盘与多视图预览',
            desc: '支持卡片网格 / 列表双视图、按文件类型筛选、全盘搜索、大文件分块上传，以及图片/视频/PDF 的站内无刷新灯箱预览。',
          },
          {
            title: '安全分享、WebDAV 与 MCP',
            desc: '支持自定义有效期与提取码的分享链接、回收站还原、标准 WebDAV Class 1/2 挂载、API Key 鉴权及约 25 个 MCP 工具。',
          },
          {
            title: '多账号隔离与权限后台',
            desc: '管理员建号、独立家目录沙箱、改密与预设/上传头像，账号管理页支持懒加载目录树与文件夹数量/容量汇总。',
          },
          {
            title: '书签库与跨端扩展生态',
            desc: '内置带拼音搜索、多级文件夹与标签筛选的书签/工作区面板，并配套 CLI 命令行工具与 Chrome 浏览器扩展。',
          },
        ],
        gallery: [
          {
            src: '/projects/davflare/01-drive-light.webp',
            title: '网盘主界面（浅色模式）',
            caption: '顶部集成全盘搜索、文件类型过滤、WebDAV / API 入口与视图切换，支持文件夹统计与卡片网格浏览。',
          },
          {
            src: '/projects/davflare/02-drive-dark.webp',
            title: '网盘主界面（暗夜模式）',
            caption: '暖橙强调色的暗色主题面板，支持一键昼夜切换，兼顾夜间长时间文件管理体验。',
          },
          {
            src: '/projects/davflare/03-file-preview.webp',
            title: '站内高清文件预览灯箱',
            caption: '直接在线预览图片、音视频与 PDF 文档，支持旋转、缩放比例、上一/下一快速切换、重命名与下载。',
          },
          {
            src: '/projects/davflare/04-share-modal.webp',
            title: '加密外链分享与提取码管理',
            caption: '支持设置分享有效期（如 7 天）与可选提取码，生成短链并统一查看或撤销已创建的分享。',
          },
          {
            src: '/projects/davflare/05-bookmarks-dark.webp',
            title: '个人书签库与工作区（暗色）',
            caption: '集成文件夹树、置顶收藏、标签过滤、拼音搜索与工作区分组，作为浏览器扩展与网盘一体入口。',
          },
          {
            src: '/projects/davflare/06-bookmarks-light.webp',
            title: '个人书签库与工作区（浅色）',
            caption: '支持卡片与列表切换、预设筛选器及快速新建，适配多设备浏览器日常资料沉淀。',
          },
        ],
      },
    },
    en: {
      name: 'Davflare · Personal Drive',
      summary:
        'Free personal drive on Cloudflare Pages + R2: web UI, WebDAV, image host & static sites, multi-user homes, and an accounts console.',
      bullets: [
        'React + TypeScript + Vite + MUI front end; Pages Functions talk to R2 — no classic server',
        'WebDAV Class 1/2, chunked uploads & thumbnails, share links / trash, API keys and MCP (~25 tools)',
        'Multi-user: password change, admin-created accounts, home jails; accounts page with lazy file tree (counts / size) and avatars (presets + upload)',
        'Separate image-host hostname, feature flags to gate surfaces; CLI + Chrome extension; forked from open-source Davflare with ongoing personal upgrades',
      ],
      showcase: {
        tagline: 'Zero-server personal cloud drive, image host, WebDAV & bookmark workspace powered by Cloudflare Pages + R2',
        intro:
          'Davflare runs on Cloudflare Pages Functions connected directly to R2 object storage—delivering private cloud storage, a dedicated image host domain, WebDAV mounting, and static-site hosting without traditional servers. Continuously upgraded from the open-source base with multi-user home isolation, lazy directory size trees, feature flags, and a companion Chrome extension.',
        highlights: [
          {
            title: 'Web File Manager & Previews',
            desc: 'Grid/list views, media-type filters, global search, chunked uploads, and an inline lightbox previewer for images, videos, and PDFs.',
          },
          {
            title: 'Shares, WebDAV & MCP Tools',
            desc: 'Expiring share links with passcodes, trash recovery, WebDAV Class 1/2 support, scoped API keys, and ~25 MCP tools.',
          },
          {
            title: 'Multi-User Home Isolation',
            desc: 'Admin user provisioning, per-user home jails, custom avatars, and an accounts console with lazy file-tree counts and sizes.',
          },
          {
            title: 'Bookmarks & Browser Extension',
            desc: 'Includes a workspace bookmark library with pinyin search, nested folders, and tags alongside a CLI and Chrome extension.',
          },
        ],
        gallery: [
          {
            src: '/projects/davflare/01-drive-light.webp',
            title: 'Cloud Drive Grid View (Light)',
            caption: 'Unified toolbar with global search, media-type filters, WebDAV/API quick entries, and folder item/size summary.',
          },
          {
            src: '/projects/davflare/02-drive-dark.webp',
            title: 'Cloud Drive Grid View (Dark)',
            caption: 'Warm-amber dark theme toggle for comfortable night-time browsing and file organization.',
          },
          {
            src: '/projects/davflare/03-file-preview.webp',
            title: 'Inline Media & Document Preview',
            caption: 'Preview images, media, and documents directly in the browser with rotate, zoom, rename, share, and download actions.',
          },
          {
            src: '/projects/davflare/04-share-modal.webp',
            title: 'Passcode-Protected Share Links',
            caption: 'Configure expiration windows and optional extraction codes with one-click copy and link revocation.',
          },
          {
            src: '/projects/davflare/05-bookmarks-dark.webp',
            title: 'Bookmarks & Workspaces (Dark)',
            caption: 'Nested folders, tags, pinned items, and pinyin search built into the companion workspace panel.',
          },
          {
            src: '/projects/davflare/06-bookmarks-light.webp',
            title: 'Bookmarks & Workspaces (Light)',
            caption: 'Filter presets and card/list view toggles synced with the Chrome extension.',
          },
        ],
      },
    },
  },
  {
    id: 'ink-shelf-ios',
    period: '2026.09',
    repo: 'https://github.com/vaezxw/inkshelf-ios',
    download: 'https://github.com/vaezxw/inkshelf-ios/releases',
    tech: ['swift', 'swiftui', 'swiftdata', 'swiftsoup', 'codemagic'],
    zh: {
      name: '墨架 · InkShelf iOS',
      summary:
        '原生 SwiftUI 本地小说阅读器（仅 iOS）：SwiftData 本地库 + iOS 26 Liquid Glass 界面，书架 / 书源 / 设置三栏，不预置任何书城。',
      bullets: [
        '本地 TXT 后台解码分章（UTF-8 / GBK），书架网格搜索与排序、书籍详情与进度；阅读器安全区与顶底栏打磨',
        '左右翻页 / 上下滚动、边滑切章、目录与书签、字号行距、纸感 / 夜间、听书 TTS（AVSpeech）',
        '书源：Legado JSON / 简易 plist、远程 zip 导入、serverList 订阅；并行搜索、正文 SwiftSoup 抽取、TOC / 正文缓存、导出与清空',
        'XcodeGen + SPM（SwiftSoup / ZIPFoundation）；Codemagic 云构建未签名 IPA，面向 iOS 26 玻璃态并兼容旧系统材质回退',
      ],
    },
    en: {
      name: 'InkShelf iOS',
      summary:
        'Native SwiftUI local novel reader (iOS-only): SwiftData store plus iOS 26 Liquid Glass UI — shelf / sources / settings, no built-in store.',
      bullets: [
        'Background TXT decode & chapter split (UTF-8 / GBK); cover-grid shelf with search/sort, book detail and progress; safe-area reader chrome',
        'Horizontal / vertical reading, edge-swipe chapter change, TOC & bookmarks, type size/leading, paper / night themes, TTS via AVSpeech',
        'Sources: Legado JSON / simple plist, remote zip import, serverList subscription; parallel search, SwiftSoup content extraction, TOC/body cache, export & clear',
        'XcodeGen + SPM (SwiftSoup / ZIPFoundation); Codemagic unsigned IPA builds; Liquid Glass on iOS 26 with material fallbacks on older OS',
      ],
    },
  },
  {
    id: 'ink-shelf',
    period: '2026.09',
    repo: 'https://github.com/vaezxw/novel-reader',
    download: 'https://github.com/vaezxw/novel-reader/releases',
    tech: ['flutter', 'dart', 'riverpod', 'codemagic'],
    zh: {
      name: '墨架 · InkShelf（Flutter）',
      summary:
        'Flutter 本地小说阅读器：Android / iOS / Web 一套代码，三 Tab（书架 / 书源 / 设置），本地书架 + 可配置书源，不预置任何书城。',
      bullets: [
        '本地 TXT 导入、编码识别、自动分章；书架封面网格与搜索、书籍详情、书源章节刷新；Web 端大文件改走 IndexedDB，避免配额打满',
        '阅读三模式（左右翻页 / 上下滚动 / 仿真翻页）+ 手势切章；进度记忆、目录与书签、字号行距、昼夜主题、自动阅读、听书 TTS、亮度跟随系统',
        '书源引擎兼容阅读 / Legado 风格 JSON：粘贴导入、导出分享与一键清空、跨源模糊 / 精准搜索、按章拉取并本地缓存',
        'Riverpod 状态管理；Codemagic 云构建未签名 IPA / release APK，Sideloadly 装到 iPhone 自用',
      ],
      showcase: {
        portrait: true,
        tagline: '一套 Flutter 代码跨 Android / iOS / Web 的极简本地小说阅读器，支持 Legado 书源与听书',
        intro:
          '墨架（InkShelf）是一款克制纯净的本地小说阅读器，采用 Riverpod 管理全端状态。核心围绕「本地书架 + 可配置书源 + 沉浸阅读设置」三栏展开，不内置任何在线书城；在 Web 端大文本自动切换至 IndexedDB 防止 localStorage 配额溢出，并通过 Codemagic 云构建产出未签名 IPA 与 Android Release APK。',
        highlights: [
          {
            title: '本地解码分章与封面书架',
            desc: '支持 UTF-8 / GBK 自动编码识别与正则分章，书架展示阅读进度角标、封面网格检索、书籍详情管理与远程章节增量刷新。',
          },
          {
            title: '三模式阅读器与语音听书',
            desc: '内置左右翻页、上下滚动与仿真翻页三种模式；集成目录跳转、书签、字号行距调节、昼夜纸感主题、自动滚动及 TTS 语音朗读。',
          },
          {
            title: 'Legado 风格书源引擎',
            desc: '支持粘贴/文件导入 JSON 书源并一键导出备份，支持跨源模糊或精准匹配搜索，选定结果后自动拉取目录并缓存正文。',
          },
          {
            title: '无 Mac 云端打包工作流',
            desc: '根目录集成 codemagic.yaml 双端流水线，在 Windows 完成代码编写后由 Codemagic 云端产出 Android APK 与可侧载 IPA。',
          },
        ],
        gallery: [
          {
            src: '/projects/ink-shelf/01-shelf.webp',
            title: '本地书架网格与 TXT 导入',
            caption: '支持一键导入本地 TXT 并自动识别编码分章，封面卡片实时标注当前阅读章节进度与本地缓存状态。',
          },
          {
            src: '/projects/ink-shelf/02-reader.webp',
            title: '沉浸式纸感阅读正文页',
            caption: '温润护眼的纸感色调与自适应分页排版，轻点屏幕中间即可呼出或收起上下阅读工具栏。',
          },
          {
            src: '/projects/ink-shelf/03-reader-toolbar.webp',
            title: '阅读工具栏（目录 / 听书 / 排版）',
            caption: '顶栏集成书签、TTS 听书与更多操作；底栏快速切换目录、字体字号、章节进度与上一/下一章。',
          },
          {
            src: '/projects/ink-shelf/04-sources.webp',
            title: '可配置书源管理与搜索双栏',
            caption: '不预置任何书城，支持粘贴/导入 Legado 风格 JSON 书源规则，支持跨源搜索、启停管理与导出备份。',
          },
          {
            src: '/projects/ink-shelf/05-settings.webp',
            title: '阅读偏好与全局设置',
            caption: '统一配置默认翻页方式、默认字号、阅读外观（跟随系统/纸感/夜间）、自动阅读速度与缓存清理。',
          },
        ],
      },
    },
    en: {
      name: 'InkShelf (Flutter)',
      summary:
        'Flutter local novel reader — one codebase for Android / iOS / Web, three tabs (shelf / sources / settings), local shelf plus configurable sources, no built-in store.',
      bullets: [
        'Import local TXT with encoding detection and auto chapter split; cover-grid shelf with search, book detail, and source chapter refresh; large Web files use IndexedDB to avoid storage quotas',
        'Three reading modes (horizontal flip / vertical scroll / page-curl) plus gesture chapter change; progress memory, TOC & bookmarks, font size/leading, day/night theme, auto-scroll, TTS, system brightness',
        'Book-source engine compatible with Legado-style JSON: paste/import, export/share and one-tap clear, cross-source fuzzy or exact search, chapter fetch into local cache',
        'Riverpod state; Codemagic cloud builds unsigned IPA / release APK, install on iPhone with Sideloadly',
      ],
      showcase: {
        portrait: true,
        tagline: 'Cross-platform Flutter local novel reader for Android, iOS & Web with configurable JSON sources and TTS',
        intro:
          'InkShelf (Flutter) is a clean local-first novel reader powered by Riverpod. Organized into three focused tabs—Bookshelf, Sources, and Settings—it avoids built-in bookstores, routes large Web text files to IndexedDB to bypass storage quota limits, and uses Codemagic CI to compile Android release APKs and unsigned iOS IPAs.',
        highlights: [
          {
            title: 'Auto Chapter Split & Cover Shelf',
            desc: 'Detects UTF-8/GBK encodings on local TXT imports, splits chapters automatically, and tracks reading progress on a searchable cover grid.',
          },
          {
            title: 'Three Reading Modes & TTS',
            desc: 'Supports horizontal page flip, vertical scroll, and page-curl modes alongside bookmarks, TOC jump, paper/night themes, auto-scroll, and TTS.',
          },
          {
            title: 'Legado-Compatible Source Engine',
            desc: 'Paste or import JSON book sources, back them up in one tap, run fuzzy/exact cross-source searches, and cache chapters locally.',
          },
          {
            title: 'Codemagic Cloud CI Builds',
            desc: 'Configured with codemagic.yaml workflows to build release APKs and sideloadable iOS IPAs directly from a Windows development workflow.',
          },
        ],
        gallery: [
          {
            src: '/projects/ink-shelf/01-shelf.webp',
            title: 'Bookshelf Grid & Local TXT Import',
            caption: 'One-tap TXT import with automatic chapter splitting and cover cards showing live chapter progress.',
          },
          {
            src: '/projects/ink-shelf/02-reader.webp',
            title: 'Distraction-Free Paper Reader',
            caption: 'Warm paper-tinted paginated layout; tap the center of the screen to toggle the top and bottom toolbars.',
          },
          {
            src: '/projects/ink-shelf/03-reader-toolbar.webp',
            title: 'Reader Controls (TOC / TTS / Typography)',
            caption: 'Quick access to bookmarks, audio TTS playback, chapter TOC, font sizing, and chapter navigation.',
          },
          {
            src: '/projects/ink-shelf/04-sources.webp',
            title: 'Configurable Book Sources & Search',
            caption: 'Manage custom Legado-style JSON sources, export backups, and search across enabled sources without preloaded stores.',
          },
          {
            src: '/projects/ink-shelf/05-settings.webp',
            title: 'Reading Preferences & Cache Settings',
            caption: 'Configure default page-turn gesture, typography scale, theme mode, auto-scroll speed, and local storage cleanup.',
          },
        ],
      },
    },
  },
  {
    id: 'genius-desk',
    period: '2026.09',
    url: 'https://finance-analytics-web.2148983461.workers.dev/dashboard',
    repo: 'https://github.com/vaezxw/finance-analytics',
    tech: ['nextjs', 'react', 'ts', 'hono', 'workers', 'd1', 'kv', 'r2'],
    zh: {
      name: '天才交易台',
      summary:
        'A 股延迟盯盘台 + 全球标的研究页：指数、资金流向、涨跌分布、板块联动与规则因子预测，部署在 Cloudflare Workers。',
      bullets: [
        '盯盘台：四大指数条、分时、资金流向、情绪综述、涨跌分布、快讯、领涨板块联动',
        '数据层：Hono API Worker 聚合东方财富延迟接口（失败回退腾讯行情），KV 60s 缓存；全球页走 Yahoo 延迟行情',
        '预测页：ret5 / RSI / 均线距离等规则因子打分；OpenNext 把 Next.js 15 部署到 Workers，另有 D1 / R2 研究数据',
        '公开延迟数据，仅供学习研究，不构成投资建议',
      ],
      showcase: {
        tagline: 'Cloudflare Workers + Next.js 15 全栈量化研究与 A 股延迟盯盘台',
        intro:
          '天才交易台是一套基于 Cloudflare 边缘计算体系搭建的个人行情研究看板：前端采用 Next.js 15 经 OpenNext 编译部署于 Workers，后端由 Hono API Worker 聚合东方财富延迟数据（指数失败时自动回退腾讯行情），配合 Cloudflare KV 60 秒缓存与 D1 / R2 历史研究数据，覆盖 A 股盯盘、板块联动、全球标的行情与规则因子打分。',
        highlights: [
          {
            title: '高密度 A 股盯盘总览',
            desc: '单屏聚合上证/深证/创业板/科创50 四大指数、主力资金净流入榜、盘面情绪综述、全市场涨跌分布直方图、指数分时曲线与实时快讯。',
          },
          {
            title: '领涨板块与个股强联动',
            desc: '自动抓取当日涨幅领先概念板块，并在底部联动展示各板块领涨核心标的与实时净流入，一眼掌握市场主线节奏。',
          },
          {
            title: '双源容错与边缘缓存',
            desc: 'Hono API Worker 统一代理东方财富延迟接口与腾讯行情备用源，利用 KV 60 秒缓存保护上游接口并实现国内边缘加速。',
          },
          {
            title: '全球标的研究与规则因子',
            desc: '支持 SPY、QQQ、NVDA、AAPL 等全球标的 OHLCV 趋势查看，并在预测页基于 ret5、RSI 与均线距离输出量化规则打分。',
          },
        ],
        gallery: [
          {
            src: '/projects/genius-desk/01-dashboard.webp',
            title: 'A 股延迟盯盘台主看板',
            caption: '四大核心指数条、概念主力资金流向、情绪综述、上证分时图、涨跌家数分布、快讯公告与领涨板块联动全屏呈现在一个终端视图中。',
          },
          {
            src: '/projects/genius-desk/02-market.webp',
            title: 'A 股指数与概念板块涨幅榜',
            caption: '集中展示当日主要指数与概念板块涨幅排行及领涨代表个股，便于快速切换盯盘焦点。',
          },
          {
            src: '/projects/genius-desk/03-predictions.webp',
            title: '规则因子预测打分面板',
            caption: '基于日线动量 ret5、RSI 强弱与均线偏离度计算方向信号（UP / NEUTRAL / DOWN）与置信度权重。',
          },
          {
            src: '/projects/genius-desk/04-global.webp',
            title: '全球标的延迟行情研究页',
            caption: '通过 Yahoo 延迟接口展示 SPY、QQQ、AAPL、NVDA 等美股与 ETF 的 3 个月日线价格走势。',
          },
        ],
      },
    },
    en: {
      name: 'Genius Trading Desk',
      summary:
        'Delayed A-share desk plus global research: indices, flows, breadth, board leadership, and rule-based factor scores — on Cloudflare Workers.',
      bullets: [
        'Desk: four-index tape, intraday, capital flows, sentiment, breadth buckets, flash news, leading boards',
        'Data: Hono API Worker over East Money delayed APIs (Tencent fallback), 60s KV cache; global page uses Yahoo delayed quotes',
        'Predictions: rule factors (ret5 / RSI / MA distance); Next.js 15 via OpenNext on Workers, plus D1 / R2 research storage',
        'Public delayed data for learning only — not investment advice',
      ],
      showcase: {
        tagline: 'Full-stack delayed A-share monitoring desk & rule-based factor research on Cloudflare Workers',
        intro:
          'Genius Trading Desk is an edge-deployed market research dashboard. Built with Next.js 15 via OpenNext on Cloudflare Workers and backed by a Hono API Worker, it aggregates delayed East Money endpoints with automatic Tencent fallback, 60-second KV caching, and D1/R2 storage for global ETF/equity studies.',
        highlights: [
          {
            title: 'All-in-One A-Share Desk',
            desc: 'Combines four major index cards, sector capital flows, market sentiment summary, intraday line chart, breadth histogram, and flash news.',
          },
          {
            title: 'Leading Boards & Stock Links',
            desc: 'Highlights top-gaining concept boards alongside their net inflows and leading constituent stocks in a compact bottom grid.',
          },
          {
            title: 'Resilient Edge Data Pipeline',
            desc: 'Hono Worker queries delayed East Money feeds (falling back to Tencent quotes) and caches responses in Cloudflare KV for 60 seconds.',
          },
          {
            title: 'Global Research & Factor Scores',
            desc: 'Tracks SPY, QQQ, NVDA, and AAPL via Yahoo delayed OHLCV charts and scores rule factors (ret5, RSI, MA distance).',
          },
        ],
        gallery: [
          {
            src: '/projects/genius-desk/01-dashboard.webp',
            title: 'A-Share Delayed Monitoring Dashboard',
            caption: 'Four-index header, sector capital net inflows, intraday chart, market breadth buckets, flash news, and leading boards.',
          },
          {
            src: '/projects/genius-desk/02-market.webp',
            title: 'Market Indices & Hot Concept Boards',
            caption: 'Ranked daily concept boards paired with their top leading stocks and percentage moves.',
          },
          {
            src: '/projects/genius-desk/03-predictions.webp',
            title: 'Rule-Based Factor Scoring',
            caption: 'Evaluates UP / NEUTRAL / DOWN directional signals with confidence percentages using ret5 and RSI metrics.',
          },
          {
            src: '/projects/genius-desk/04-global.webp',
            title: 'Global Equities & ETF Research',
            caption: 'Interactive selector and 3-month close-price trend chart for US ETFs and major equities.',
          },
        ],
      },
    },
  },
  {
    id: 'mohhen',
    period: '2026',
    url: 'https://mohhen-blog.pages.dev',
    repo: 'https://github.com/vaezxw/personal-blog',
    tech: ['vue3', 'vite', 'd1', 'pages', 'r2', 'chartjs', 'js', 'sqlite'],
    zh: {
      name: '墨痕 · 个人博客',
      summary:
        'Vue 3 + Vite 个人博客全栈：Cloudflare Pages Functions / D1 / R2，多用户社交、创作工作室与数据仪表盘。',
      bullets: [
        '技术栈：Vue 3 Composition API、Vite、Pages Functions、D1（SQLite）、R2 附件、JWT + httpOnly Cookie、Chart.js 仪表盘',
        '产品能力：富文本/Markdown、评论与 @提及、点赞/点踩互斥、收藏、转载来源卡、互关私信分享、通知与邮件摘要',
        '性能优化：列表接口瘦身与 lean enrich、文章/me/首页短 TTL 缓存与请求去重、KeepAlive 软刷新、转载 stash 秒开、发布后预热缓存',
        '工程实践：D1 迁移演进、国内可直连 Cloudflare Pages、中英双语与主题切换',
      ],
      showcase: {
        tagline: 'Vue 3 + Cloudflare 全栈个人博客：内容创作、社交互动、数据洞察、本地工具箱与站内 AI',
        intro:
          '「墨痕」是完全独立设计并部署在 Cloudflare Pages + Functions + D1 + R2 上的全栈博客系统。除了基础的 Markdown / 富文本双模写作、文章目录大纲与多用户社交互动外，还内置了 Chart.js 数据仪表盘、11 款纯本地开发者工具箱、可自接 OpenAI 兼容模型与本机 Cursor CLI 的 AI 对话工作台，以及现在你正在浏览的双语个人档案与简历工作室。',
        highlights: [
          {
            title: '边缘全栈与高性能缓存',
            desc: 'Pages Functions 直连 D1 与 R2；实现列表瘦身裁剪、60s 短 TTL 内存缓存与并发去重、KeepAlive 无感刷新及发布后自动预热。',
          },
          {
            title: '互动阅读与社交体系',
            desc: '支持动态 TOC 目录大纲、代码高亮与 Mermaid 图表、赞/踩互斥、收藏、转载来源卡、互关好友私信分享文章与邮件定时摘要。',
          },
          {
            title: 'Chart.js 数据仪表盘',
            desc: '实时统计 30 天互动趋势、互动构成环形图、近一年 53 周发文热力图、高热文章排行及点踩情绪接受度分析。',
          },
          {
            title: '站内工具箱与 AI 对话',
            desc: '提供 JSON/Base64/AES/哈希/正则/文档转换等 11 款纯浏览器本地工具，并支持服务端加密保存模型密钥进行跨设备 AI 对话。',
          },
        ],
        gallery: [
          {
            src: '/projects/mohhen/01-home-feed.webp',
            title: '首页文章流与全局导航',
            caption: '极简清爽的阅读列表布局，集成全站搜索、实时消息/通知角标、中英双语切换与昼夜主题切换。',
          },
          {
            src: '/projects/mohhen/02-post-detail.webp',
            title: '文章详情与侧边目录大纲',
            caption: '支持 Markdown 排版、自适应滚动追踪大纲（TOC）、点赞/点踩互斥、收藏、转载与长图/二维码分享。',
          },
          {
            src: '/projects/mohhen/03-analytics-dashboard.webp',
            title: '创作者数据仪表盘',
            caption: '展示总热度/阅读/赞踩 KPI、内容接受度分析、53 周发文热力图及 Chart.js 多维互动图表。',
          },
          {
            src: '/projects/mohhen/04-toolbox.webp',
            title: '纯本地在线开发者工具箱',
            caption: '涵盖 JSON 格式化、中英互译、Base64 互转、AES 加密、时间戳、哈希、UUID、正则测试与文档格式转换。',
          },
          {
            src: '/projects/mohhen/05-ai-chat.webp',
            title: '站内 AI 对话工作台',
            caption: '支持多模型 API 配置（服务端密文存储）与本机 Cursor CLI 中继，会话持久化至 D1 并支持 Markdown 渲染。',
          },
          {
            src: '/projects/mohhen/06-about-dark.webp',
            title: '暗黑模式终端风「关于我」',
            caption: '支持昼夜双主题、中英切换、技术栈与项目双向高亮、长图推荐海报生成与一键简历工作室导出。',
          },
        ],
      },
    },
    en: {
      name: 'Mohhen · Personal Blog',
      summary:
        'Full-stack Vue 3 + Vite blog on Cloudflare Pages Functions / D1 / R2 — social features, studio, and analytics.',
      bullets: [
        'Stack: Vue 3 Composition API, Vite, Pages Functions, D1 (SQLite), R2 uploads, JWT + httpOnly cookies, Chart.js dashboard',
        'Product: rich text/Markdown, comments & @mentions, like/dislike mutex, favorites, repost source cards, mutual-friend DMs, notifications + email digest',
        'Perf: slim list APIs + lean enrich, short-TTL post/me/home caches with inflight dedupe, KeepAlive soft refresh, repost stash for instant compose, warm cache after publish',
        'Ops: D1 migrations, China-reachable Cloudflare Pages, bilingual UI and theme toggle',
      ],
      showcase: {
        tagline: 'Full-stack Vue 3 + Cloudflare blog with writing studio, social graph, analytics, toolbox & AI chat',
        intro:
          'Mohhen is a custom full-stack personal blog deployed on Cloudflare Pages, Functions, D1, and R2. Alongside dual rich-text/Markdown authoring and social interactions, it ships a Chart.js analytics dashboard, 11 client-side developer tools, an OpenAI-compatible AI chat workspace, and this bilingual About & Resume Studio.',
        highlights: [
          {
            title: 'Edge Full-Stack & Caching',
            desc: 'Pages Functions over D1 & R2 with slim list projections, short-TTL client caches, inflight request deduplication, KeepAlive refresh, and cache warming.',
          },
          {
            title: 'Rich Reading & Social Flow',
            desc: 'Floating scroll-tracked TOC, Markdown/Mermaid rendering, like/dislike mutex, favorites, repost source cards, mutual-friend DMs, and email digests.',
          },
          {
            title: 'Chart.js Analytics Board',
            desc: 'Visualizes 30-day engagement trends, interaction mix, a 53-week publishing heatmap, top posts, and dislike sentiment ratios.',
          },
          {
            title: 'Local Toolbox & AI Chat',
            desc: '11 offline browser utilities (JSON, Base64, AES, Hash, Regex, Doc convert) plus encrypted multi-provider AI chat & local Cursor CLI relay.',
          },
        ],
        gallery: [
          {
            src: '/projects/mohhen/01-home-feed.webp',
            title: 'Home Feed & Global Header',
            caption: 'Clean editorial post stream with instant search, unread notification badges, bilingual switcher, and day/night toggle.',
          },
          {
            src: '/projects/mohhen/02-post-detail.webp',
            title: 'Article Reader & Floating TOC',
            caption: 'Markdown article layout with collapsible outline, like/dislike/favorite actions, reposting, and QR/poster sharing.',
          },
          {
            src: '/projects/mohhen/03-analytics-dashboard.webp',
            title: 'Author Analytics Dashboard',
            caption: 'Summary KPI cards, sentiment & dislike-ratio breakdown, 53-week posting heatmap, and Chart.js visualizations.',
          },
          {
            src: '/projects/mohhen/04-toolbox.webp',
            title: 'Client-Side Developer Toolbox',
            caption: '11 browser-local tools including JSON formatter, translator, Base64, AES crypto, timestamps, hashing, UUID, regex, and doc conversion.',
          },
          {
            src: '/projects/mohhen/05-ai-chat.webp',
            title: 'Built-in AI Chat Workspace',
            caption: 'Persisted conversations connected to user-configured OpenAI-compatible endpoints or a local Cursor CLI relay.',
          },
          {
            src: '/projects/mohhen/06-about-dark.webp',
            title: 'Dark Theme About & Resume Terminal',
            caption: 'Terminal-styled About view with interactive stack/project filtering, share poster generator, and Resume Studio.',
          },
        ],
      },
    },
  },
  {
    id: 'hotel-analyzer',
    period: '2026',
    repo: 'https://github.com/vaezxw/hotel-price-analyzer',
    download: 'https://github.com/vaezxw/hotel-price-analyzer/releases',
    tech: ['python', 'playwright', 'sqlite'],
    zh: {
      name: '酒店房价采集与分析',
      summary: '个人数据分析工具：Playwright 采集指定城市/酒店房价，SQLite 积累时间序列，导出 Excel 趋势与波动率报表。',
      bullets: [
        '登录态持久化 + 详情页全房型采集，重复日期自动更新落库',
        'CustomTkinter GUI + PyInstaller 打包 exe，支持定时多时段「一条龙」',
        '分析表 / 业务汇总 / 趋势图导出，QQ 邮箱 SMTP 自动发送附件',
      ],
      showcase: {
        tagline: 'Playwright 自动化采集 + SQLite 时序沉淀 + 波动率 Excel 报表与定时邮件一条龙桌面工具',
        intro:
          '面向个人学习与市场波动观察打造的 Python 桌面端数据分析工具。通过 Playwright 持久化登录态抓取指定城市与酒店的全房型公开价格，按「城市 × 酒店 × 入住日 × 房型 × 四时段」自动去重落入 SQLite 数据库，结合 CustomTkinter 图形界面提供均值、标准差、CV 变异系数、环比变化分析及定时自动执行与 QQ 邮箱报表推送。',
        highlights: [
          {
            title: '全房型采集与时序去重',
            desc: '支持持久化浏览器登录态与详页滚动全房型采集，按 10:00 / 14:00 / 18:00 / 22:00 四时段自动归档并 upsert 更新重复日期。',
          },
          {
            title: '统计学分析与双报表导出',
            desc: '自动计算各酒店价格均值、极值、标准差与 CV 波动率及日环比变动，一键生成带嵌入式趋势图的 Excel 分析表与业务汇总表。',
          },
          {
            title: '多时段定时调度引擎',
            desc: '内置滚动天数 / 固定区间调度器，可自定义多触发时刻与星期掩码，支持无头后台连续执行「采集 → 分析 → 导出 → 发邮」。',
          },
          {
            title: 'QQ 邮箱推送与独立 exe 打包',
            desc: '支持配置 QQ 邮箱 SMTP 授权码在导出后自动发送附件，并通过 PyInstaller 将 Python 运行时与 Chromium 浏览器打包为免安装版。',
          },
        ],
        gallery: [
          {
            src: '/projects/hotel-analyzer/01-main-dark.webp',
            title: '桌面 GUI 主界面与分析日志（深色）',
            caption: '支持城市与指定酒店录入、入住日期选择、实时任务控制、CV 波动率与环比分析日志输出及底部免责确认机制。',
          },
          {
            src: '/projects/hotel-analyzer/02-main-light.webp',
            title: '桌面 GUI 主界面（浅色模式）',
            caption: '跟随系统深浅外观切换的 CustomTkinter 桌面窗口，集成一条龙、采集、分析、导出与定时任务入口。',
          },
          {
            src: '/projects/hotel-analyzer/03-schedule-dialog.webp',
            title: '多时段定时采集调度中心',
            caption: '支持配置滚动未来 N 天或固定日期区间、自定义 10:00 / 14:00 / 18:00 等多时刻节点及星期触发规则。',
          },
          {
            src: '/projects/hotel-analyzer/04-mail-dialog.webp',
            title: 'QQ 邮箱 SMTP 自动发送设置',
            caption: '支持填写发件授权码、多收件人列表与邮件主题前缀，导出 Excel 报表后自动 SSL 加密推送附件。',
          },
        ],
      },
    },
    en: {
      name: 'Hotel Price Collector & Analyzer',
      summary:
        'Personal analytics tool: scrape city/hotel rates with Playwright, store time series in SQLite, export Excel trends and volatility.',
      bullets: [
        'Persisted login + full room-type detail scrape; upsert by date',
        'CustomTkinter GUI + PyInstaller exe; scheduled multi-slot runs',
        'Analysis / business summary / charts; QQ SMTP auto-send',
      ],
      showcase: {
        tagline: 'Desktop Playwright collector, SQLite time-series analyzer, Excel volatility reporter & scheduler',
        intro:
          'A personal Python desktop tool built for non-commercial hotel rate tracking and market-volatility analysis. It uses Playwright with persisted login state to capture full room-type quotes, upserts time-series snapshots into SQLite across four daily slots, calculates CV volatility and day-over-day shifts, and automates multi-slot runs plus QQ SMTP Excel delivery.',
        highlights: [
          {
            title: 'Full Room-Type Time-Series Store',
            desc: 'Persists session state, scrolls detail pages for every room type, and upserts rows by city, hotel, check-in date, room type, and 4 daily time slots.',
          },
          {
            title: 'Volatility Stats & Excel Charts',
            desc: 'Computes mean, median, min/max, standard deviation, CV volatility, and day-over-day changes, exporting dual analysis & summary Excel workbooks.',
          },
          {
            title: 'Multi-Slot Background Scheduler',
            desc: 'Configure rolling N-day or fixed-range schedules with custom daily timestamps, weekday masks, and headless one-click pipelines.',
          },
          {
            title: 'SMTP Auto-Delivery & Standalone EXE',
            desc: 'Automatically emails generated Excel reports over SSL SMTP (QQ Mail) and bundles via PyInstaller with Playwright Chromium.',
          },
        ],
        gallery: [
          {
            src: '/projects/hotel-analyzer/01-main-dark.webp',
            title: 'Desktop Workbench & Analytics Log (Dark)',
            caption: 'City/hotel input, date range pickers, pipeline controls, live CV volatility & DoD log output, and compliance gate.',
          },
          {
            src: '/projects/hotel-analyzer/02-main-light.webp',
            title: 'Desktop Workbench (Light Mode)',
            caption: 'System-adaptive CustomTkinter interface with one-click collect, analyze, Excel export, and scheduler actions.',
          },
          {
            src: '/projects/hotel-analyzer/03-schedule-dialog.webp',
            title: 'Multi-Slot Task Scheduler Dialog',
            caption: 'Configure rolling date windows, multiple daily trigger times (10:00 / 14:00 / 18:00), weekday filters, and headless execution.',
          },
          {
            src: '/projects/hotel-analyzer/04-mail-dialog.webp',
            title: 'QQ Mail SSL SMTP Auto-Send Settings',
            caption: 'Configure SMTP authorization code, recipient list, and subject prefix to automatically email exported Excel reports.',
          },
        ],
      },
    },
  },
  {
    id: 'device-lifecycle',
    period: '2026',
    tech: ['vue3', 'ts', 'vite', 'element-plus', 'git'],
    zh: {
      name: '设备生命周期管理',
      summary: '企业设备申购、验收、台账、维修养护、报废/闲置、知识库等全流程 B 端系统。',
      bullets: [
        '独立落地申购/验收/台账/批量导入/安装拆除等模块',
        '冒烟回归：权限、导入导出、登录态、部门-执行人联动、表单校验',
        '路由守卫、请求拦截层、字典标准化与 Vite 分包优化',
      ],
    },
    en: {
      name: 'Device Lifecycle Management',
      summary:
        'Enterprise B-end system for purchase, acceptance, assets, maintenance, scrap/idle, and knowledge base.',
      bullets: [
        'Owned purchase / acceptance / ledger / bulk import / install-remove modules',
        'Smoke tests: permissions, import/export, session, dept–assignee, validation',
        'Route guards, interceptors, dictionary standards, Vite chunking',
      ],
    },
  },
  {
    id: 'revenue30',
    period: '2026',
    tech: ['vue3', 'ts', 'element-plus', 'echarts', 'pdfjs', 'nginx', 'jenkins'],
    zh: {
      name: '营收管理系统',
      summary: '燃气行业营收核心系统：档案、报表、限购、开户审核、流量计详情、告警配置等。',
      bullets: [
        '报表后台下载任务（20 万级导出）与进度列表',
        '24h 抄表流量计详情：4G/BBT 双协议，表格/图表双视图',
        '声速告警全局+档案自定义、IC 卡限购读卡提示等业务规则',
        'PDF.js Nginx/360 浏览器兼容方案沉淀',
      ],
    },
    en: {
      name: 'Revenue Management System',
      summary:
        'Core gas-industry revenue suite: archives, reports, purchase limits, onboarding review, meter details, alerts.',
      bullets: [
        'Background report jobs (200k+ rows) with progress UI',
        '24h meter details: 4G/BBT dual protocol, table + chart views',
        'Sonic alarm rules and IC-card limit prompts',
        'PDF.js hardening for Nginx / 360 browser quirks',
      ],
    },
  },
  {
    id: 'contract-sign',
    period: '2026',
    tech: ['vue3', 'uniapp', 'pdfjs', 'pdflib', 'canvas', 'git'],
    zh: {
      name: '三端网签合同',
      summary: 'Web + App + H5 合同预览、签名落点、扫码签署全链路；业务沉淀为 uni-app 插件库开源发布。',
      bullets: [
        'pdfjs-dist + pdf-lib + Canvas2d 画板，解决图层冲突与透明导出',
        '二维码加密 + token 联调，H5 外网扫码签署',
        '签名坐标归一化，抽离 SignPad / PdfSignViewer / ContractSign 组件',
      ],
    },
    en: {
      name: 'Multi-end Contract Signing',
      summary:
        'Web + App + H5 contract preview, signature anchors, and QR signing — extracted into an open uni-app plugin.',
      bullets: [
        'pdfjs-dist + pdf-lib + Canvas2d; layer conflicts and transparent PNG export',
        'Encrypted QR + token flow for public H5 signing',
        'Normalized sign coords; SignPad / PdfSignViewer / ContractSign',
      ],
    },
  },
  {
    id: 'contract-sign-ui',
    period: '2026',
    plugin: 'https://ext.dcloud.net.cn/plugin?id=28142',
    tech: ['uniapp', 'pdfjs', 'canvas', 'js'],
    zh: {
      name: '合同签署 PDF 预览画板签署',
      summary:
        'uni-app 插件市场开源免费组件库：App 端 PDF 预览、签署锚点定位、renderjs 横屏画板签名，Vue2 / Vue3 双版本即装即用。',
      bullets: [
        'SignPad 横屏画板（renderjs + Canvas）、PdfSignViewer（PDF.js 预览 + 锚点）、ContractSign 一站式签署',
        '支持 view-only 预览、signed-map 回显、exportPng 透明 PNG 导出；内置 sdk/core 与 platform 适配',
        '兼容 App-Vue / App-NVue、Android 6+；MIT 协议，插件市场免费下载（v0.1.1）',
      ],
    },
    en: {
      name: 'Contract PDF Preview & Sign Pad',
      summary:
        'Free open-source uni-app plugin: App PDF preview, sign anchors, renderjs landscape pad — Vue 2/3 ready.',
      bullets: [
        'SignPad (renderjs + Canvas), PdfSignViewer (PDF.js + anchors), ContractSign all-in-one',
        'view-only, signed-map replay, transparent PNG export; sdk/core + platform adapters',
        'App-Vue / App-NVue, Android 6+; MIT on DCloud market (v0.1.1)',
      ],
    },
  },
  {
    id: 'workbench-app',
    period: '2026',
    tech: ['uniapp', 'canvas', 'pdfjs', 'vant'],
    zh: {
      name: '智慧工单 / 安检 App',
      summary: '移动端智慧工作台：安检、工单、简易开户、基表抄表、审核时间线等能力。',
      bullets: [
        '安检/工单/我的模块 UI 重构与体验统一',
        '审核时间线、二维码/PDF/视频能力、隐患等级展示',
        '安检发票：PC 可视化模板 → App 打印机绑定 → TSPL/云打印',
      ],
    },
    en: {
      name: 'Smart Work Orders / Safety App',
      summary:
        'Mobile workbench for safety checks, tickets, light onboarding, meter reading, and review timelines.',
      bullets: [
        'UI refresh across safety / tickets / profile modules',
        'Review timeline, QR/PDF/video, hazard levels',
        'Safety invoices: PC templates → App printer bind → TSPL/cloud print',
      ],
    },
  },
  {
    id: 'scada',
    period: '2026',
    tech: ['vue3', 'mqtt', 'js'],
    zh: {
      name: 'SCADA 工业流程图',
      summary: '工业流程图可视化：IoT 平台图标搭建、监测点位置调整与 MQTT 数据联调。',
      bullets: [
        '工业流程图搭建与监测点展示优化',
        '监测点排序与 MQTT 新增点位数据联调',
      ],
    },
    en: {
      name: 'SCADA Process Diagrams',
      summary: 'Industrial process visualization: IoT icons, monitor points, and MQTT data wiring.',
      bullets: [
        'Process diagram layout and monitor-point UX',
        'Point ordering and MQTT onboarding for new sensors',
      ],
    },
  },
  {
    id: 'grid-platform',
    period: '2023 — 2025',
    tech: ['vue2', 'element-ui', 'vant', 'echarts', 'gis', 'scss'],
    zh: {
      name: '网格化智慧运营平台',
      summary: '大屏 + PC + H5 城市数据运营平台，GIS 打点、人员定位、图表与大屏适配组件沉淀。',
      bullets: [
        'GIS 地图容器自适应与人员签到签退',
        'ECharts 大屏 2K/4K/8K 适配组件复用',
        'H5 rem/vw 适配与 Intersection Observer 懒加载',
      ],
    },
    en: {
      name: 'Grid Smart Operations Platform',
      summary:
        'City ops platform across big-screen / PC / H5 — GIS pins, staff location, charts, and display adapters.',
      bullets: [
        'Responsive GIS container and check-in / check-out',
        'Reusable ECharts adapters for 2K/4K/8K walls',
        'H5 rem/vw layout and Intersection Observer lazy-load',
      ],
    },
  },
  {
    id: 'gov-oa',
    period: '2022',
    tech: ['vue2', 'element-ui', 'echarts', 'pdfjs', 'scss'],
    zh: {
      name: '政务 OA / 区块链可视化',
      summary: '行政 OA 与区块链数据可视化：动态路由、富文本、PDF 分片预览、图表大屏。',
      bullets: [
        'Vuex 权限菜单与动态路由',
        'PDF.js 大文件分片按需加载',
        'wangEditor 富文本封装与 ECharts 请求层统一',
      ],
    },
    en: {
      name: 'Gov OA / Blockchain Viz',
      summary:
        'Administrative OA and blockchain dashboards: dynamic routes, rich text, chunked PDF preview, chart walls.',
      bullets: [
        'Vuex permission menus and dynamic routing',
        'Chunked on-demand PDF.js for large files',
        'wangEditor wrappers and unified ECharts request layer',
      ],
    },
  },
]

const categoryLabelsZh = {
  core: '语言 / 框架',
  build: '构建',
  ui: 'UI 组件',
  viz: '可视化',
  media: '文档 / 画布',
  iot: '物联网',
  infra: '云 / 边缘',
  ops: '工程化',
  style: '样式',
  mobile: '跨端',
}

const categoryLabelsEn = {
  core: 'Lang / Framework',
  build: 'Build',
  ui: 'UI Kits',
  viz: 'Visualization',
  media: 'Docs / Canvas',
  iot: 'IoT',
  infra: 'Cloud / Edge',
  ops: 'Engineering',
  style: 'Styling',
  mobile: 'Cross-end',
}

function localizeName(name, locale) {
  if (name && typeof name === 'object') return name[locale] || name.zh || ''
  return name
}

export function getProfile(locale = 'zh') {
  return locale === 'en' ? profileEn : profileZh
}

export function getTechStack(locale = 'zh') {
  return techStackBase.map((t) => ({
    ...t,
    name: localizeName(t.name, locale),
  }))
}

export function getProjects(locale = 'zh') {
  const lang = locale === 'en' ? 'en' : 'zh'
  return projectsBase.map((p) => {
    const text = p[lang] || p.zh
    return {
      id: p.id,
      period: p.period,
      url: p.url,
      repo: p.repo,
      download: p.download,
      plugin: p.plugin,
      tech: p.tech,
      name: text.name,
      summary: text.summary,
      bullets: text.bullets,
      showcase: text.showcase || null,
    }
  })
}

export function getCategoryLabels(locale = 'zh') {
  return locale === 'en' ? categoryLabelsEn : categoryLabelsZh
}

/** @deprecated 兼容旧引用，默认中文 */
export const profile = profileZh
export const techStack = getTechStack('zh')
export const projects = getProjects('zh')
export const categoryLabels = categoryLabelsZh

export function projectsForTech(techId, locale = 'zh') {
  return getProjects(locale).filter((p) => p.tech.includes(techId))
}

export function techForProject(projectId, locale = 'zh') {
  const project = getProjects(locale).find((p) => p.id === projectId)
  if (!project) return []
  return getTechStack(locale).filter((t) => project.tech.includes(t.id))
}
