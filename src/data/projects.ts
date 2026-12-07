export type ProjectCategory = 'web3' | 'product' | '3d-oss'

export interface ProjectImage {
  src: string
  caption: string
}

export interface FeaturedProject {
  id: string
  repo: string
  title: string
  tagline: string
  description: string
  category: ProjectCategory
  badge: string
  status: 'Live' | 'Testnet Live' | 'Prototype' | 'Open Source'
  year: string
  flagship?: boolean
  coverImage?: string
  gallery?: ProjectImage[]
  fallbackVisual?: 'genealogy' | 'tea' | 'dota'
  highlights: string[]
  stack: string[]
  links: {
    live?: string
    gnoweb?: string
    github: string
  }
}

export const PROFILE = {
  name: 'Hung Nguyen',
  handle: 'killdabeat91',
  role: 'Web3 & Full-Stack Builder',
  location: 'Vietnam',
  headline: 'Shipping deterministic Web3 protocols, real-time analytics & tactile web apps.',
  bio: 'Dev by day, problem-solver by night. Building integer-exact smart contracts on Gno.land, real-time RWA market intelligence, and clean TypeScript + React interfaces.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/126967392?v=4',
  githubUrl: 'https://github.com/killdabeat91',
  gnoAddress: 'g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7',
  gnoProfileUrl: 'https://onyx.testnets.gno.land/r/g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7/hourglass',
  // Update these anytime with your public handles
  xUrl: '',
  email: '',
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'hourglass',
    repo: 'hourglass',
    title: 'Hourglass',
    tagline: 'Programmable Vesting Curves & Native ugnot Streaming on Gno.land',
    description:
      'Trustless payment streaming and 4-shape vesting vault on Gno.land (onyx-1). Separates a reusable 128/192-bit zero-float math & on-chain SVG package from a solvent vault realm, paired with a zero-backend React dApp.',
    category: 'web3',
    badge: 'Gnome Tavern Hackathon',
    status: 'Testnet Live',
    year: '2026',
    flagship: true,
    coverImage: '/previews/hourglass-dark.png',
    gallery: [
      {
        src: '/previews/hourglass-dark.png',
        caption: 'Live onyx-1 Vault Dashboard — Locked TVL, ticking Claimable Now & Solvency check',
      },
      {
        src: '/previews/hourglass-svg.png',
        caption: 'Stream Inspector — Native vector chart generated 100% on-chain via gno.land/p/nt/svg/v0',
      },
      {
        src: '/previews/hourglass-curves.png',
        caption: 'Compare 4 Curves — Frontloaded, Linear, Stepped tranches & Backloaded (t²) timeline scrubber',
      },
      {
        src: '/previews/hourglass-adena.png',
        caption: 'Live Adena Wallet Approve Transaction on onyx-1 + 1-click gnokey CLI export',
      },
    ],
    highlights: [
      '128/192-bit exact integer math (zero floating-point drift, zero dust loss)',
      'Native on-chain SVG charts via p/nt/svg/v0 + zero-infra gnoweb fallback',
      'Live Adena Wallet broadcast, gnokey CLI & 19 passing Gno unit tests',
    ],
    stack: ['Gno v1.8.1', 'React 19', 'TypeScript', 'Tailwind v4', 'Recharts', 'Adena Wallet'],
    links: {
      live: 'https://killdabeat91.github.io/hourglass/',
      gnoweb: 'https://onyx.testnets.gno.land/r/g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7/hourglass',
      github: 'https://github.com/killdabeat91/hourglass',
    },
  },
  {
    id: 'rwa-pulse',
    repo: 'rwa-pulse',
    title: 'RWA Pulse',
    tagline: 'Real-Time Market Monitor & Cross-Issuer Spread Scanner for Tokenized RWAs',
    description:
      'Live analytics terminal powered by the CoinMarketCap Pro API v5 Real-World Assets suite. Surfaces real-time wrapper spreads in basis points across Paxos, Tether, Ondo, Backed, bStocks, Robinhood & Republic.',
    category: 'web3',
    badge: 'CoinMarketCap Hackathon',
    status: 'Live',
    year: '2026',
    flagship: true,
    coverImage: '/previews/rwa-pulse.png',
    gallery: [
      {
        src: '/previews/rwa-pulse.png',
        caption: 'RWA Pulse Dashboard — Global crypto benchmark, issuer share & cross-issuer spread radar',
      },
    ],
    highlights: [
      'Cross-Issuer Wrapper Spread Radar in bps & % with automatic unit normalization',
      'Top 10 Market Cap vs 24h Volume chart with Dual/Shared axis toggle',
      '14-day indexed two-asset performance comparison from batched v5 quotes',
    ],
    stack: ['TypeScript', 'React', 'Next.js / Vite', 'Recharts', 'CMC Pro API v5', 'Vercel'],
    links: {
      live: 'https://rwa-pulse-eosin.vercel.app/',
      github: 'https://github.com/killdabeat91/rwa-pulse',
    },
  },
  {
    id: 'traffic-3d',
    repo: 't-junction-traffic-simulation-3d-vietnam',
    title: 'Vietnam T-Junction 3D Sim',
    tagline: 'Interactive Three.js Urban Traffic & Motorbike Filtering Simulation',
    description:
      'Browser-based 3D intersection simulator modeling Vietnamese road dynamics: motorbike lane filtering, right-turn-on-red signals, overtaking lane changes, countdown traffic lights, and dynamic day/night cycles.',
    category: '3d-oss',
    badge: 'WebGL / 3D Simulation',
    status: 'Open Source',
    year: '2025',
    coverImage: '/previews/traffic-3d.png',
    gallery: [
      {
        src: '/previews/traffic-3d.png',
        caption: 'Real-time Three.js 3D intersection with cars, motorbikes, trucks & live countdown signals',
      },
    ],
    highlights: [
      'Realistic multi-agent yielding, overtaking & motorbike lane-filtering logic',
      'Dynamic day/night lighting, shadows, countdown traffic lights & orbit camera',
    ],
    stack: ['Three.js', 'JavaScript', 'WebGL', 'Simulation'],
    links: {
      github: 'https://github.com/killdabeat91/t-junction-traffic-simulation-3d-vietnam',
    },
  },
  {
    id: 'genealogy-hub',
    repo: 'GenelogyHub',
    title: 'Genealogy Hub',
    tagline: 'SwiftUI-Inspired Family Tree & Heritage Management Platform',
    description:
      'Bilingual (VI/EN) family heritage application featuring an interactive zoom/pan family tree, solar-to-lunar Can-Chi calendar conversion, transparent clan fund tracking, and event countdowns.',
    category: 'product',
    badge: 'Full-Stack UI',
    status: 'Open Source',
    year: '2026',
    fallbackVisual: 'genealogy',
    highlights: [
      'Interactive zoomable family graph + rich member biographies & heritage gallery',
      'Vietnamese Lunar Calendar (Can-Chi / Zodiac) conversion & transparent fund ledger',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Dark Mode', 'i18n (VI/EN)'],
    links: {
      github: 'https://github.com/killdabeat91/GenelogyHub',
    },
  },
  {
    id: 'tea-app-hub',
    repo: 'TeaAppHub',
    title: 'TeaAppHub',
    tagline: 'Zero-Install Milk Tea Ordering Concept for Zalo Mini App',
    description:
      'Interactive product prototype & landing page tailored for Vietnam’s 74M+ Zalo users — demonstrating a 30-second in-chat ordering flow with zero app-store friction.',
    category: 'product',
    badge: 'Zalo Mini App Concept',
    status: 'Prototype',
    year: '2026',
    fallbackVisual: 'tea',
    highlights: [
      'Interactive mobile ordering prototype embedded directly in product showcase',
      'Designed around Zalo Mini App UX constraints with bilingual documentation',
    ],
    stack: ['React', 'Vite', 'Zalo Mini App', 'UI Prototype'],
    links: {
      github: 'https://github.com/killdabeat91/TeaAppHub',
    },
  },
  {
    id: 'awesome-dota2',
    repo: 'awesome-dota2-resources',
    title: 'Awesome Dota 2 Resources',
    tagline: 'Curated Directory of Dota 2 Analytics, Guides & Learning Tools',
    description:
      'Community-maintained open-source awesome-list organizing top Dota 2 educational channels, replay analytics platforms, hero guides, and esports resources.',
    category: '3d-oss',
    badge: 'Curated Open Source',
    status: 'Open Source',
    year: '2026',
    fallbackVisual: 'dota',
    highlights: [
      'Structured learning tracks for beginners through Immortal-rank analytics',
      'Clean Markdown taxonomy covering OpenDota, Stratz, Dotabuff & coaching channels',
    ],
    stack: ['Markdown', 'Open Source', 'Curated List'],
    links: {
      github: 'https://github.com/killdabeat91/awesome-dota2-resources',
    },
  },
]

// Curated fallback metadata for the live GitHub repository index
export interface RepoFallback {
  name: string
  description: string
  language: string
  homepage?: string
  pushed_at: string
  stargazers_count: number
  forks_count: number
  fork?: boolean
  topics: string[]
}

export const FALLBACK_REPOS: RepoFallback[] = [
  {
    name: 'hourglass',
    description:
      'Programmable vesting curves & native ugnot payment streaming vault on Gno.land (onyx-1) with on-chain SVG charts.',
    language: 'TypeScript',
    homepage: 'https://killdabeat91.github.io/hourglass/',
    pushed_at: '2026-12-06T15:25:52Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['gno', 'web3', 'vesting', 'defi', 'react'],
  },
  {
    name: 'rwa-pulse',
    description:
      'Real-time tokenized RWA market monitor and cross-issuer wrapper spread scanner built on CoinMarketCap Pro API v5.',
    language: 'TypeScript',
    homepage: 'https://rwa-pulse-eosin.vercel.app',
    pushed_at: '2026-12-06T10:16:57Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['rwa', 'analytics', 'fintech', 'typescript'],
  },
  {
    name: 'agent402-toolkit',
    description:
      'Open-source x402 toolkit: seller helpers, buyer MCP wallet with spend limits (Solana + Base), and bonded jobs on Solana.',
    language: 'TypeScript',
    pushed_at: '2026-12-05T09:59:10Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    topics: ['x402', 'mcp', 'solana', 'base'],
  },
  {
    name: 'GenelogyHub',
    description:
      'SwiftUI-inspired family tree & heritage management app — interactive genealogy graph, lunar calendar events & fund tracking.',
    language: 'JavaScript',
    pushed_at: '2026-02-26T07:44:13Z',
    stargazers_count: 0,
    forks_count: 1,
    topics: ['react', 'vite', 'family-tree', 'dark-mode'],
  },
  {
    name: 'TeaAppHub',
    description: 'Zalo Mini App concept for milk tea ordering — interactive UI prototype & landing page.',
    language: 'JavaScript',
    pushed_at: '2026-02-27T07:28:50Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['zalo-mini-app', 'react', 'vite', 'prototype'],
  },
  {
    name: 'awesome-dota2-resources',
    description:
      'Curated list of top Dota 2 guides, tutorials, analytics tools, and community resources.',
    language: 'Markdown',
    pushed_at: '2026-03-01T07:36:37Z',
    stargazers_count: 0,
    forks_count: 1,
    topics: ['awesome-list', 'dota2', 'resources'],
  },
  {
    name: 't-junction-traffic-simulation-3d-vietnam',
    description:
      'Web-based 3D Vietnamese T-junction traffic simulation built with Three.js featuring motorbike filtering & dynamic lighting.',
    language: 'JavaScript',
    pushed_at: '2025-12-06T11:35:47Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['threejs', 'webgl', '3d', 'simulation'],
  },
  {
    name: 'nextjs-blog-app',
    description: 'Full-stack TypeScript blog application built with Next.js.',
    language: 'TypeScript',
    pushed_at: '2026-10-27T15:08:36Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['nextjs', 'typescript'],
  },
  {
    name: 'fullstackopen-part0',
    description: 'Full Stack Open (University of Helsinki) — modern web app architecture & SPA sequence diagrams.',
    language: 'JavaScript',
    pushed_at: '2026-10-29T07:41:42Z',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['fullstackopen', 'web'],
  },
]

export const STACK_GROUPS = [
  {
    title: 'Smart Contracts & Web3',
    items: [
      'Gno (v1.8.1)',
      '128/192-bit Integer Math',
      'On-Chain SVG (p/nt/svg)',
      'Adena Wallet / gnokey',
      'ABCI RPC (vm/qeval)',
      'x402 / MCP Payments',
    ],
  },
  {
    title: 'Frontend & Data Visualization',
    items: [
      'React 19',
      'TypeScript',
      'Next.js & Vite',
      'Tailwind CSS v4',
      'Recharts & SVG',
      'Three.js / WebGL',
    ],
  },
  {
    title: 'Backend, Infra & Shipping',
    items: [
      'Node.js',
      'CoinMarketCap Pro API',
      'GitHub Actions CI/CD',
      'GitHub Pages & Vercel',
      'Playwright Automation',
      'Zero-Backend dApps',
    ],
  },
]

export const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#eab308',
  Go: '#00add8',
  Gno: '#d97706',
  Markdown: '#8b5cf6',
  Python: '#3572a5',
  CSS: '#6366f1',
  HTML: '#e34c26',
}
