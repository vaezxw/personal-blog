/** 个人档案数据：技术栈 ↔ 项目 双向关联（中英双语） */

const profileZh = {
  name: 'VAE',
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
    '自研项目：工业 3D 数字孪生平台「Plant Station 3D Studio」、多仓 Git 分支治理桌面端「Git Branch Studio」、本博客「墨痕」、Cloudflare 网盘「Davflare」、A 股延迟盯盘台「天才交易台」、Flutter 跨端「墨架」与原生 SwiftUI「墨架 iOS」。',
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
    'Side projects: 3D digital twin platform “Plant Station 3D Studio”, desktop multi-repo tool “Git Branch Studio”, this blog “Mohhen”, Cloudflare drive “Davflare”, delayed A-share desk “Genius Trading Desk”, Flutter “InkShelf”, and native SwiftUI “InkShelf iOS”.',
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
    ],
    zh: {
      name: 'Plant Station 3D Studio · 工业数字孪生平台',
      summary:
        '面向燃气智能制造、输配调压、报警监控、水务换热与综合能源站的 3D 工艺低代码搭建与大屏监视全栈平台（Studio 前端 + NestJS 后端）。',
      bullets: [
        '3D 渲染内核：React 18 + TypeScript + Three.js 命令式引擎与 React 状态解耦（60fps 主循环、射线地面直拖与轴向磁吸、TransformControls、正交倒角布管、3 种管道流动与测点联动、整站 .glb 导出）',
        '资产与 PBR 材质：内置 58 项工业与 Zenner 燃气表模型资产（Blender / GLB，Git LFS 管理）及自定义 .glb 导入；程序化 CanvasTexture PBR 材质与离屏缩略图渲染',
        '低代码大屏与控制台：24 列自由栅格（react-grid-layout）+ @dnd-kit + ECharts 6 与 9 类大屏原子控件、4 套主题（含液态玻璃）及 11 模块 / 23 项 RBAC 权限；支持 remote-api / local-mock 双模式与 SCADA iframe 桥接',
        '配套后端（plant-station-3d-server）：NestJS 10 + Fastify 4 + Drizzle ORM + PostgreSQL + JWT 鉴权；通过 MQTT 订阅与 WebSocket 网关实时推送遥测，定时批量落库历史测点',
      ],
      showcase: {
        tagline: '无需专业三维建模软件，浏览器内完成工业 3D 工艺搭建、正交布管与 24 列数字孪生大屏发布',
        intro:
          'Plant Station 3D Studio 是一套面向燃气表智能制造、燃气输配调压、报警监控、水务换热与综合能源站的企业级三维数字孪生低代码平台。前端以命令式 Three.js 引擎与 React 18 状态层解耦，后端由 plant-station-3d-server（NestJS + Fastify + Drizzle + PostgreSQL + MQTT/WS）提供工程持久化、RBAC 鉴权与实时遥测流，同时也支持无后端的 local-mock 离线独立演示，并可通过 SCADA iframe postMessage 契约无缝嵌入现有监控宿主。',
        highlights: [
          {
            title: '3D 工艺搭建工作台',
            desc: '左侧 58 类工业/燃气表资产拖拽入场，支持地面射线直拖、轴向磁吸对齐、Q/W/E/R/P 变换、正交倒角自动布管、可配置做旧混凝土地坪与整站 .glb 导出。',
          },
          {
            title: '24 列低代码大屏编排',
            desc: '基于 react-grid-layout 与 @dnd-kit 实现悬浮卡片自由编排，内置 9 类原子控件与 ECharts 实时曲线，支持空白区鼠标穿透操控底层 3D 场景及设备双向联动。',
          },
          {
            title: '高精度 PBR 资产与双模式',
            desc: '程序化生成拉丝不锈钢、冲孔护网与灯带反射贴图；内置 21 款 Zenner 燃气表与 35 款重工业模型，支持自定义 .glb 上传及 remote-api / local-mock 一键切换。',
          },
          {
            title: '企业级控制台与全栈遥测',
            desc: '覆盖 11 个控制台模块与 23 项 RBAC 权限码；NestJS 后端通过 MQTT 订阅与 WebSocket 网关实时推流并按 3 秒批量写入 PostgreSQL 历史表。',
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
            title: '58 类 3D 模型资产库（离屏 WebGL 缩略图）',
            caption: '涵盖调压计量撬、旋风分离器、安全切断阀、超声波/膜式/罗茨燃气表与装配产线，支持悬停自转与本地 .glb 导入预览。',
          },
          {
            src: '/projects/plant-station-3d/05-console-home.webp',
            title: '企业级控制台与 RBAC 工作空间',
            caption: '集厂站项目管理、已发布大屏中心、行业样板间、数据源与 SCADA 联调中心、用户角色权限于一体的后台入口。',
          },
          {
            src: '/projects/plant-station-3d/06-zenner-meters.webp',
            title: 'Blender 精细建模燃气表资产矩阵',
            caption: '仓库内置 21 款 Zenner 物联网燃气表、超声波表、工商业表与波纹管配件 .glb 资产（Git LFS 管理），贴合工业现场还原。',
          },
        ],
      },
    },
    en: {
      name: 'Plant Station 3D Studio · Industrial Digital Twin',
      summary:
        'Full-stack 3D industrial process low-code builder and dashboard platform for gas metering, regulation, safety, water & energy stations (Studio + NestJS server).',
      bullets: [
        '3D engine: decoupled imperative Three.js core with React 18 + TypeScript (60fps loop, ground drag & axis snap, TransformControls, orthogonal piping with 3 flow modes, full-station .glb export)',
        'Assets & PBR: 58 industrial & Zenner gas-meter models (Blender / GLB via Git LFS) plus custom .glb upload; procedural CanvasTexture PBR materials and offscreen thumbnails',
        'Low-code dashboard & RBAC: 24-col grid (react-grid-layout) + @dnd-kit + ECharts 6 with 9 atomic widgets, 4 themes (incl. Liquid Glass), 11-module / 23-permission console, remote-api/local-mock dual mode, and SCADA iframe bridge',
        'Backend server (plant-station-3d-server): NestJS 10 + Fastify 4 + Drizzle ORM + PostgreSQL + JWT; MQTT broker ingestion and WebSocket telemetry gateway with batched history persistence',
      ],
      showcase: {
        tagline: 'Browser-native 3D industrial process composition, orthogonal piping, and 24-column digital twin publishing',
        intro:
          'Plant Station 3D Studio is a full-stack low-code 3D digital twin platform built for smart gas-meter manufacturing, pressure regulation stations, alarm monitoring, water heat-exchange, and integrated energy stations. An imperative Three.js engine stays decoupled from React 18 state for 60fps responsiveness, paired with plant-station-3d-server (NestJS, Fastify, Drizzle, PostgreSQL, MQTT/WebSocket) as well as offline local-mock mode and SCADA iframe bridge.',
        highlights: [
          {
            title: '3D Process Studio Workbench',
            desc: 'Drag in 58 industrial & meter assets with raycast ground dragging, axis snapping, Q/W/E/R/P transforms, chamfered orthogonal piping, configurable floor slabs, and .glb export.',
          },
          {
            title: '24-Column Low-Code Dashboard',
            desc: 'Floating overlay cards built on react-grid-layout and @dnd-kit with 9 atomic widgets and live ECharts curves; empty regions pass pointer events straight through to 3D orbit/picking.',
          },
          {
            title: 'Procedural PBR & Dual-Mode Assets',
            desc: 'Deterministic CanvasTexture brushed steel, perforated metal, and concrete surfaces; 21 Zenner gas-meter models + 35 heavy-industry GLBs plus custom .glb upload.',
          },
          {
            title: 'Enterprise Console & Live Telemetry',
            desc: '11 console modules guarded by 23 RBAC permissions; NestJS backend ingests MQTT topics, streams over WebSocket, and batches telemetry history into PostgreSQL every 3s.',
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
            title: '58-Asset 3D Library with Offscreen Previews',
            caption: 'Covers metering skids, cyclone separators, shut-off valves, ultrasonic/membrane/roots meters, and robotic lines with hover turntable previews.',
          },
          {
            src: '/projects/plant-station-3d/05-console-home.webp',
            title: 'Enterprise Console & RBAC Workspace',
            caption: 'Unified management hub for station projects, published releases, industry presets, data sources, SCADA integration, and permissions.',
          },
          {
            src: '/projects/plant-station-3d/06-zenner-meters.webp',
            title: 'Blender-Crafted Zenner Gas Meter Models',
            caption: '21 custom-modeled Zenner smart NB-IoT, ultrasonic, commercial meters, and corrugated hose fittings stored via Git LFS.',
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
    tech: ['tauri', 'rust', 'react', 'ts', 'vite', 'tailwindcss', 'zustand', 'xyflow', 'git'],
    zh: {
      name: 'Git Branch Studio · 多仓分支治理工作台',
      summary:
        '基于 Tauri v2 + Rust + React 的桌面端多仓库 Git 分支治理工作台：融合 SourceTree 风格图谱操作与研发规范泳道拦截，提供 Windows 安装包与在线自动更新。',
      bullets: [
        '桌面内核：Tauri v2 + Rust（tokio 异步调度原生 Git CLI、按仓写锁隔离、临时 Worktree、notify v8 监听 .git 变更、keyring 系统凭据存储）',
        '多仓工作台：多仓标签页、父目录递归扫描（兼容 Windows Junction）、SVG 多轨 DAG 图谱、双模 Diff 查看器及暂存 / 提交 / Pull / Push / Reset 日常操作',
        '泳道规范治理：React 19 + Zustand v5 + @xyflow/react v12 泳道画布，支持 .git-workflow.json 流向拦截、merge-tree 无感冲突预检、一键重组 test 与 Patch-ID Hotfix 漏合回流',
        '双平台与自动更新：原生 TLS 对接 GitLab v4 / GitHub REST API（展示 MR/PR 与 CI 状态）；内置 Ed25519 验签在线更新与一键卸载，GitHub Actions 自动构建发布 .exe / .msi 安装包',
      ],
      showcase: {
        tagline: 'SourceTree 级精细提交操作 × 研发规范泳道治理，告别 test 环境污染与 Hotfix 漏合',
        intro:
          'Git Branch Studio 是基于 Tauri v2 与 Rust 打造的桌面端多仓库 Git 治理客户端。它把日常所需的本地/远端分支树、SVG 多轨 DAG 图谱与代码 Diff 对比，和团队级研发规范（如禁止 test 反向合入 main/release/feat、无感 merge-tree 冲突预检、一键重组 test 分支、基于 Patch-ID 的 Hotfix 漏合追踪与批量回流）融合在一个轻量桌面应用中，并内置自动快照回滚与 Ed25519 签名在线升级。',
        highlights: [
          {
            title: 'Rust 异步内核与 Worktree 隔离',
            desc: '基于 tokio 调度原生 Git CLI 并按仓库粒度加写锁；冲突预检、重组 test 与批量 cherry-pick 均在隔离临时 Worktree 中完成，不打断当前工作区开发。',
          },
          {
            title: '泳道流向拦截与安全快照',
            desc: '通过 .git-workflow.json 将分支分道到 main / release / test / feat / hotfix / custom，拖线合并自动校验方向规范，重型操作前自动保留 refs/gbs-backup/* 快照。',
          },
          {
            title: 'Hotfix 漏合与跨仓联动',
            desc: '基于 git log --cherry-pick Patch-ID 精准扫描 hotfix 缺失补丁并一键批量回流；多仓总览支持项目分组、Junction 递归扫描、批量 Fetch 与跨仓联动建分支。',
          },
          {
            title: 'GitLab / GitHub 协同与自动升级',
            desc: 'Token 加密存入 Windows Credential Manager，卡片直显 MR/PR 与 CI 状态；集成 tauri-plugin-updater 与 GitHub Actions 自动构建 .exe / .msi 发布包。',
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
            caption: '左栏区分本地与远端分支及待推/待拉计数，右上渲染全仓彩色分支轨线，右下支持统一 Diff 与完整文件内容双模对比及暂存提交。',
          },
          {
            src: '/projects/git-branch-studio/03-hotfix-tracker.webp',
            title: 'Hotfix 补丁漏合追踪与批量回流中心',
            caption: '基于 Git Patch-ID 自动识别遗漏热修复的目标分支（release / custom 等），勾选后可在隔离 Worktree 一键批量 cherry-pick 并推送提 MR。',
          },
          {
            src: '/projects/git-branch-studio/04-multi-repo-overview.webp',
            title: '多仓库总览看板与项目分组',
            caption: '支持按业务线分组管理多项目仓库，实时展示当前分支、未提交改动、Hotfix 缺口，支持递归扫描（含 Junction）批量 Fetch 与跨仓建同名分支。',
          },
          {
            src: '/projects/git-branch-studio/05-home-liquid-glass.webp',
            title: 'iOS 27 液态玻璃主题首页与演示入口',
            caption: '支持浅色、深色、跟随系统与液态玻璃四套外观及自定义强调色，内置版本在线检查更新与独立客户端卸载工具。',
          },
        ],
      },
    },
    en: {
      name: 'Git Branch Studio',
      summary:
        'Tauri v2 + Rust + React desktop multi-repo Git governance workbench: combines SourceTree-style DAG workflows with branch-flow guardrails, shipping Windows installers and auto-updates.',
      bullets: [
        'Desktop engine: Tauri v2 + Rust (tokio async Git CLI orchestration, per-repo write locks, isolated Worktrees, notify v8 .git watcher, OS keyring credential store)',
        'Multi-repo workbench: repo tabs, recursive workspace scan (Windows Junction aware), SVG multi-lane DAG graph, dual-mode Diff viewer, and stage / commit / pull / push / reset',
        'Swimlane governance: React 19 + Zustand v5 + @xyflow/react v12 canvas with .git-workflow.json rules, merge-tree conflict preflight, safe test rebuild, and Patch-ID hotfix cherry-pick backfill',
        'Platform & updater: native-TLS GitLab v4 / GitHub REST integration (MR/PR & CI status), Ed25519-signed in-app auto-updater, built-in uninstaller, and GitHub Actions .exe / .msi releases',
      ],
      showcase: {
        tagline: 'SourceTree-grade commit control meets team swimlane governance — preventing test pollution and missed hotfixes',
        intro:
          'Git Branch Studio is a lightweight desktop multi-repo Git governance client built with Tauri v2 and Rust. It unifies daily local/remote branch trees, SVG multi-lane DAG graphs, and dual-mode Diff inspection with workflow swimlane guardrails, conflict-free merge-tree preflight, safe test branch rebuilding, Patch-ID hotfix backfill, automatic safety snapshots, and Ed25519-verified auto-updates.',
        highlights: [
          {
            title: 'Async Rust Core & Worktree Isolation',
            desc: 'Schedules native Git CLI via tokio with per-repo write mutexes; preflights, test rebuilds, and batch cherry-picks run inside isolated Worktrees without disturbing active edits.',
          },
          {
            title: 'Swimlane Guardrails & Safety Snapshots',
            desc: 'Organizes branches into main / release / test / feat / hotfix / custom lanes via .git-workflow.json, blocks forbidden merges like test -> main, and snapshots refs/gbs-backup/* before heavy ops.',
          },
          {
            title: 'Hotfix Backfill & Multi-Repo Sync',
            desc: 'Uses git log --cherry-pick Patch-ID analysis to spot missing hotfixes across release and customer branches; supports recursive repo scan (including Windows Junctions), batch Fetch, and linked branch creation.',
          },
          {
            title: 'GitLab / GitHub & Signed Auto-Updates',
            desc: 'Stores API tokens in Windows Credential Manager via keyring, displays live MR/PR & CI badges, and ships .exe / .msi installers via GitHub Actions with tauri-plugin-updater.',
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
            caption: 'Local/remote branch trees with ahead/behind indicators, colored SVG commit graph, and dual-mode unified Diff / full-file viewer.',
          },
          {
            src: '/projects/git-branch-studio/03-hotfix-tracker.webp',
            title: 'Hotfix Patch-ID Tracker & Batch Backfill',
            caption: 'Detects unmerged hotfix patches across release and customer branches and executes isolated Worktree batch cherry-picks in one click.',
          },
          {
            src: '/projects/git-branch-studio/04-multi-repo-overview.webp',
            title: 'Multi-Repo Overview & Project Groups',
            caption: 'Monitor branch states, dirty changes, and hotfix gaps across grouped repos with batch Fetch and synchronized cross-repo branching.',
          },
          {
            src: '/projects/git-branch-studio/05-home-liquid-glass.webp',
            title: 'Liquid Glass Home & Theme Engine',
            caption: 'Light, dark, system, and iOS 27 Liquid Glass themes with custom accent colors, in-app signed updater, and built-in uninstaller.',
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
