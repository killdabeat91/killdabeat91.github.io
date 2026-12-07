export interface ProjectImage {
  src: string
  caption: string
}

export interface RepoItem {
  name: string
  title: string
  description: string
  language: string
  homepage?: string
  gnoweb?: string
  githubUrl: string
  pushedAt: string
  stars: number
  forks: number
  fork: boolean
  topics: string[]
  featured: boolean
  order: number
  coverImage?: string
  gallery?: ProjectImage[]
  note?: string
}

export const PROFILE = {
  name: 'Hung Nguyen',
  handle: 'killdabeat91',
  location: 'Vietnam',
  bio: 'Software builder working on Web3 smart contracts (Gno.land), real-time market analytics, and TypeScript / React web apps.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/126967392?v=4',
  githubUrl: 'https://github.com/killdabeat91',
  gnoAddress: 'g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7',
  gnoRealmUrl: 'https://onyx.testnets.gno.land/r/g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7/hourglass',
}

// Optional rich overrides for specific repos (descriptions, local previews, gnoweb links).
// Any NEW public repo with a live Website / GitHub Pages OR topic "featured" is automatically
// promoted to Featured Builds without editing this file!
export interface RepoOverride {
  title?: string
  description?: string
  homepage?: string
  gnoweb?: string
  note?: string
  featured?: boolean
  order?: number
  coverImage?: string
  gallery?: ProjectImage[]
  topics?: string[]
  language?: string
}

export const REPO_OVERRIDES: Record<string, RepoOverride> = {
  hourglass: {
    title: 'Hourglass',
    description:
      'Trustless native ugnot payment streaming & 4-shape programmable vesting vault on Gno.land (onyx-1) with 128/192-bit integer math and on-chain SVG charts.',
    homepage: 'https://killdabeat91.github.io/hourglass/',
    gnoweb: 'https://onyx.testnets.gno.land/r/g163vla4kt6wd2aghv0qwyazjuvtw30npuy92yk7/hourglass',
    note: 'Gno.land · Gnome Tavern',
    featured: true,
    order: 1,
    coverImage: '/previews/hourglass-dark.png',
    gallery: [
      { src: '/previews/hourglass-dark.png', caption: 'Live onyx-1 Vault Dashboard & Solvency Check' },
      { src: '/previews/hourglass-svg.png', caption: 'On-Chain Vector SVG Chart (gno.land/p/nt/svg/v0)' },
      { src: '/previews/hourglass-curves.png', caption: '4-Curve Comparison Lab (Linear, Stepped, Backloaded, Frontloaded)' },
      { src: '/previews/hourglass-adena.png', caption: 'Live Adena Wallet Transaction Approval on onyx-1' },
    ],
    topics: ['gno', 'web3', 'react', 'typescript'],
  },
  'rwa-pulse': {
    title: 'RWA Pulse',
    description:
      'Real-time tokenized Real-World Assets monitor and cross-issuer spread scanner built on CoinMarketCap Pro API v5.',
    homepage: 'https://rwa-pulse-eosin.vercel.app/',
    note: 'CMC API Hackathon',
    featured: true,
    order: 2,
    coverImage: '/previews/rwa-pulse.png',
    gallery: [{ src: '/previews/rwa-pulse.png', caption: 'RWA Pulse Dashboard & Cross-Issuer Spread Radar' }],
    topics: ['rwa', 'analytics', 'typescript', 'vercel'],
  },
  't-junction-traffic-simulation-3d-vietnam': {
    title: 'Vietnam T-Junction 3D Sim',
    description:
      'Browser 3D intersection traffic simulation in Three.js modeling motorbike filtering, lane changing, countdown traffic lights, and day/night lighting.',
    note: 'Three.js / WebGL',
    featured: true,
    order: 3,
    coverImage: '/previews/traffic-3d.png',
    gallery: [{ src: '/previews/traffic-3d.png', caption: '3D Intersection Simulation with Three.js' }],
    topics: ['threejs', 'webgl', '3d'],
  },
  genelogyhub: {
    title: 'Genealogy Hub',
    description:
      'Bilingual (VI/EN) family tree and heritage management app in React + Vite with interactive zoom/pan graph, lunar calendar conversion, and clan fund ledger.',
    featured: true,
    order: 4,
  },
  teaapphub: {
    title: 'TeaAppHub',
    description:
      'Zalo Mini App ordering concept and interactive UI prototype for milk tea shops in Vietnam.',
  },
  'awesome-dota2-resources': {
    title: 'Awesome Dota 2 Resources',
    description:
      'Curated open-source directory of Dota 2 analytics tools, tutorials, coaching channels, and learning guides.',
    language: 'Markdown',
  },
  'nextjs-blog-app': {
    title: 'Next.js Blog App',
    description: 'TypeScript blog application built with Next.js.',
  },
  'fullstackopen-part0': {
    title: 'Full Stack Open — Part 0',
    description: 'Web application architecture fundamentals and SPA sequence diagrams.',
  },
}

// Snapshot used while loading or if GitHub API rate limit is reached
export const FALLBACK_SNAPSHOT: Array<{
  name: string
  description: string | null
  homepage: string | null
  language: string | null
  pushed_at: string
  stargazers_count: number
  forks_count: number
  fork: boolean
  has_pages?: boolean
  topics?: string[]
}> = [
  {
    name: 'hourglass',
    description: null,
    homepage: 'https://killdabeat91.github.io/hourglass/',
    language: 'TypeScript',
    pushed_at: '2026-12-06T15:25:52Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    has_pages: true,
    topics: ['gno', 'web3', 'typescript'],
  },
  {
    name: 'rwa-pulse',
    description: null,
    homepage: 'https://rwa-pulse-eosin.vercel.app',
    language: 'TypeScript',
    pushed_at: '2026-12-06T10:16:57Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    topics: ['rwa', 'analytics', 'typescript'],
  },
  {
    name: 'agent402-toolkit',
    description:
      'Open-source x402 toolkit: seller helpers, a buyer MCP wallet with spend limits (Solana + Base), and bonded jobs on Solana.',
    homepage: '',
    language: 'TypeScript',
    pushed_at: '2026-12-05T09:59:10Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    topics: ['x402', 'mcp'],
  },
  {
    name: 'GenelogyHub',
    description:
      'Family tree & heritage management app — React + Vite, interactive genealogy tree, lunar calendar events, fund management & bilingual (VI/EN) support.',
    homepage: '',
    language: 'JavaScript',
    pushed_at: '2026-02-26T07:44:13Z',
    stargazers_count: 0,
    forks_count: 1,
    fork: false,
    topics: ['react', 'vite', 'family-tree'],
  },
  {
    name: 'TeaAppHub',
    description: 'Zalo Mini App concept for milk tea ordering — UI prototype & landing page.',
    homepage: '',
    language: 'JavaScript',
    pushed_at: '2026-02-27T07:28:50Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    topics: ['react', 'vite', 'zalo-mini-app'],
  },
  {
    name: 'awesome-dota2-resources',
    description:
      'A curated list of the best Dota 2 guides, tutorials, YouTube channels, analytics tools, and community resources.',
    homepage: '',
    language: 'Markdown',
    pushed_at: '2026-03-01T07:36:37Z',
    stargazers_count: 0,
    forks_count: 1,
    fork: false,
    topics: ['awesome-list', 'dota2'],
  },
  {
    name: 't-junction-traffic-simulation-3d-vietnam',
    description: null,
    homepage: null,
    language: 'JavaScript',
    pushed_at: '2025-12-06T11:35:47Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    topics: ['threejs', '3d'],
  },
  {
    name: 'nextjs-blog-app',
    description: null,
    homepage: null,
    language: 'TypeScript',
    pushed_at: '2026-10-27T15:08:36Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    topics: ['nextjs', 'typescript'],
  },
  {
    name: 'fullstackopen-part0',
    description: null,
    homepage: null,
    language: 'JavaScript',
    pushed_at: '2026-10-29T07:41:42Z',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    topics: [],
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
  Rust: '#dea584',
}

export function prettifyRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

export function normalizeRepos(rawList: typeof FALLBACK_SNAPSHOT): RepoItem[] {
  return rawList
    .filter((r) => r.name.toLowerCase() !== `${PROFILE.handle}.github.io`)
    .map((r) => {
      const ov = REPO_OVERRIDES[r.name.toLowerCase()]
      const topics = r.topics?.length ? r.topics : ov?.topics || []
      const liveUrl =
        r.homepage?.trim() ||
        ov?.homepage ||
        (r.has_pages ? `https://${PROFILE.handle}.github.io/${r.name}/` : undefined)

      const hasFeaturedTopic = topics.some((t) =>
        ['featured', 'showcase', 'portfolio'].includes(t.toLowerCase()),
      )
      // Automatically feature any original repo with topic "featured"/"showcase" OR a live deployed site!
      const autoFeatured = !r.fork && (hasFeaturedTopic || Boolean(liveUrl))
      const isFeatured = ov?.featured ?? autoFeatured

      // Use local screenshot if configured, or automatic GitHub OpenGraph preview so every featured card aligns cleanly
      const autoCover =
        ov?.coverImage ||
        (isFeatured ? `https://opengraph.githubassets.com/1/${PROFILE.handle}/${r.name}` : undefined)

      return {
        name: r.name,
        title: ov?.title || prettifyRepoName(r.name),
        description:
          r.description?.trim() ||
          ov?.description ||
          'Open-source repository on GitHub.',
        language: r.language || ov?.language || 'Code',
        homepage: liveUrl,
        gnoweb: ov?.gnoweb,
        githubUrl: `https://github.com/${PROFILE.handle}/${r.name}`,
        pushedAt: r.pushed_at,
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        fork: r.fork,
        topics: topics.filter((t) => !['featured', 'showcase', 'portfolio'].includes(t.toLowerCase())),
        featured: isFeatured,
        order: ov?.order ?? 100,
        coverImage: autoCover,
        gallery: ov?.gallery,
        note: ov?.note,
      }
    })
}
