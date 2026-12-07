import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  GitFork,
  Github,
  Globe,
  Images,
  Layers,
  MapPin,
  Moon,
  Search,
  Star,
  Sun,
  Terminal,
} from 'lucide-react'
import {
  FALLBACK_REPOS,
  FEATURED_PROJECTS,
  LANG_COLORS,
  PROFILE,
  STACK_GROUPS,
  type FeaturedProject,
  type ProjectCategory,
  type RepoFallback,
} from './data/projects'
import { CoverFallback } from './components/CoverFallback'
import { ProjectModal } from './components/ProjectModal'

interface GithubApiRepo {
  name: string
  description: string | null
  homepage: string | null
  language: string | null
  pushed_at: string
  stargazers_count: number
  forks_count: number
  fork: boolean
  topics?: string[]
  has_pages?: boolean
}

function formatMonthYear(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function BrandMonogram() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line-strong bg-subtle font-mono text-xs font-semibold tracking-tight text-ink">
      HN
    </span>
  )
}

export default function App() {
  const [dark, setDark] = useState(true)
  const [heroIdx, setHeroIdx] = useState(0)
  const [category, setCategory] = useState<'all' | ProjectCategory>('all')
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null)
  const [copiedAddr, setCopiedAddr] = useState(false)

  const [repos, setRepos] = useState<RepoFallback[]>(FALLBACK_REPOS)
  const [repoSyncState, setRepoSyncState] = useState<'loading' | 'live' | 'cached'>('loading')
  const [repoQuery, setRepoQuery] = useState('')
  const [hideForks, setHideForks] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Live sync public repositories from GitHub API while preserving curated descriptions/homepages
  useEffect(() => {
    let active = true
    const fallbackMap = new Map(FALLBACK_REPOS.map((r) => [r.name.toLowerCase(), r]))

    fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<GithubApiRepo[]>
      })
      .then((data) => {
        if (!active || !Array.isArray(data)) return
        const merged: RepoFallback[] = data
          .filter((r) => r.name.toLowerCase() !== `${PROFILE.handle}.github.io`)
          .map((r) => {
            const fb = fallbackMap.get(r.name.toLowerCase())
            const liveUrl =
              r.homepage?.trim() ||
              fb?.homepage ||
              (r.has_pages ? `https://${PROFILE.handle}.github.io/${r.name}/` : undefined)
            return {
              name: r.name,
              description: r.description?.trim() || fb?.description || 'Public repository on GitHub.',
              language: r.language || fb?.language || 'Markdown',
              homepage: liveUrl,
              pushed_at: r.pushed_at,
              stargazers_count: r.stargazers_count ?? 0,
              forks_count: r.forks_count ?? 0,
              fork: r.fork,
              topics: r.topics?.length ? r.topics : fb?.topics || [],
            }
          })
        if (merged.length > 0) {
          setRepos(merged)
          setRepoSyncState('live')
        } else {
          setRepoSyncState('cached')
        }
      })
      .catch(() => {
        if (active) setRepoSyncState('cached')
      })

    return () => {
      active = false
    }
  }, [])

  const flagships = useMemo(() => FEATURED_PROJECTS.filter((p) => p.flagship), [])
  const heroProject = flagships[heroIdx] || FEATURED_PROJECTS[0]

  const filteredProjects = useMemo(() => {
    if (category === 'all') return FEATURED_PROJECTS
    return FEATURED_PROJECTS.filter((p) => p.category === category)
  }, [category])

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase()
    return repos.filter((r) => {
      if (hideForks && r.fork) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q) ||
        r.topics.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [repos, repoQuery, hideForks])

  function copyGnoAddress() {
    navigator.clipboard?.writeText(PROFILE.gnoAddress)
    setCopiedAddr(true)
    setTimeout(() => setCopiedAddr(false), 1600)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <BrandMonogram />
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-ink">{PROFILE.name}</span>
              <span className="hidden font-mono text-xs text-ink-faint sm:inline">
                @{PROFILE.handle}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-ink-muted md:flex">
            <a href="#builds" className="transition-colors hover:text-ink">
              Featured Builds
            </a>
            <a href="#repositories" className="transition-colors hover:text-ink">
              Repositories
            </a>
            <a href="#stack" className="transition-colors hover:text-ink">
              Stack
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle color theme"
              className="rounded-md border border-line bg-surface p-1.5 text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-medium text-surface transition-opacity hover:opacity-90"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-70" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="hero-grid border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-positive shadow-[0_0_8px_var(--pf-positive)]" />
                <span>{PROFILE.role}</span>
                <span className="text-line-strong">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-ink-faint" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
                {PROFILE.headline}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {PROFILE.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href="#builds"
                  className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-xs font-medium text-surface transition-opacity hover:opacity-90"
                >
                  Explore Featured Builds
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                >
                  <Github className="h-3.5 w-3.5" />
                  @{PROFILE.handle}
                  <ExternalLink className="h-3 w-3 text-ink-faint" />
                </a>
                <button
                  type="button"
                  onClick={copyGnoAddress}
                  title="Copy Gno.land deployer address"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-subtle px-3 py-2.5 font-mono text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  {copiedAddr ? (
                    <Check className="h-3.5 w-3.5 text-positive" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-faint" />
                  )}
                  <span>
                    {copiedAddr
                      ? 'Copied Gno addr'
                      : `${PROFILE.gnoAddress.slice(0, 8)}…${PROFILE.gnoAddress.slice(-5)}`}
                  </span>
                </button>
              </div>

              {/* Crisp 4-cell credibility strip */}
              <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface sm:grid-cols-4 sm:divide-y-0">
                <div className="px-4 py-3">
                  <div className="font-mono text-xs text-ink-faint">Live Web3 Apps</div>
                  <div className="mt-1 text-lg font-semibold tracking-tight tabular-nums text-ink">
                    2 Deployed
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-xs text-ink-faint">Public Repos</div>
                  <div className="mt-1 text-lg font-semibold tracking-tight tabular-nums text-ink">
                    {repos.length}+ Open
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-xs text-ink-faint">Core Stack</div>
                  <div className="mt-1 text-sm font-semibold tracking-tight text-ink">
                    Gno · React · TS
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-xs text-ink-faint">Focus</div>
                  <div className="mt-1 text-sm font-semibold tracking-tight text-accent">
                    DeFi & Tooling
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Flagship Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
                <div className="flex items-center justify-between border-b border-line bg-subtle/70 px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                    <span className="ml-2 font-mono text-[11px] text-ink-faint">
                      flagship/{heroProject.repo}
                    </span>
                  </div>
                  <div className="inline-flex rounded border border-line bg-canvas p-0.5 text-[11px]">
                    {flagships.map((fp, i) => (
                      <button
                        key={fp.id}
                        type="button"
                        onClick={() => setHeroIdx(i)}
                        className={`rounded px-2 py-0.5 font-medium transition-colors ${
                          i === heroIdx
                            ? 'bg-surface text-ink shadow-2xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {fp.title}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(heroProject)}
                  className="group relative block w-full overflow-hidden border-b border-line bg-canvas text-left"
                >
                  <img
                    src={heroProject.coverImage}
                    alt={heroProject.title}
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pt-8 pb-3 text-xs text-white">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-positive" />
                      {heroProject.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[11px] backdrop-blur-xs">
                      <Images className="h-3 w-3" />
                      {heroProject.gallery?.length || 1} view{(heroProject.gallery?.length || 1) > 1 ? 's' : ''}
                    </span>
                  </div>
                </button>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-ink">
                        {heroProject.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-ink-muted">{heroProject.tagline}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {heroProject.links.live && (
                      <a
                        href={heroProject.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-ink px-3 py-2 text-xs font-medium text-surface transition-opacity hover:opacity-90"
                      >
                        Launch Live
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(heroProject)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-line bg-subtle px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                    >
                      Details
                    </button>
                    <a
                      href={heroProject.links.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${heroProject.title} GitHub repository`}
                      className="inline-flex items-center justify-center rounded-md border border-line bg-subtle p-2 text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6">
        {/* Featured Builds Showcase */}
        <section id="builds" className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs font-medium tracking-wider uppercase text-accent">
                01 / Selected Work
              </div>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                Featured Builds
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Shipped protocols, real-time terminals, 3D simulations, and product prototypes.
              </p>
            </div>

            <div className="inline-flex flex-wrap rounded-md border border-line bg-subtle p-0.5 text-xs">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'web3', label: 'Web3 & DeFi' },
                  { id: 'product', label: 'Product & UI' },
                  { id: '3d-oss', label: '3D & Open Source' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded px-3 py-1.5 font-medium transition-colors ${
                    category === tab.id
                      ? 'bg-surface text-ink shadow-2xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong"
              >
                {/* Clickable 16:9 visual preview */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative block aspect-video w-full overflow-hidden border-b border-line bg-canvas text-left"
                >
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  ) : (
                    <CoverFallback kind={project.fallbackVisual || 'genealogy'} />
                  )}

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-xs">
                      {project.badge}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.status === 'Live' || project.status === 'Testnet Live'
                            ? 'bg-positive'
                            : 'bg-amber-400'
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>

                  {project.gallery && project.gallery.length > 1 && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <Images className="h-3 w-3" />
                      {project.gallery.length} screenshots
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-ink-muted">{project.tagline}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-ink-faint">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-xs text-ink">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span className="text-ink-muted">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-medium text-surface transition-opacity hover:opacity-90"
                      >
                        Live App
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.links.gnoweb && (
                      <a
                        href={project.links.gnoweb}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-subtle px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                      >
                        <Globe className="h-3 w-3 text-accent" />
                        gnoweb
                      </a>
                    )}
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Code
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="ml-auto text-xs font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                    >
                      Inspect →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Live Public Repositories Directory */}
        <section id="repositories" className="scroll-mt-20 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase text-accent">
                <span>02 / Open Source Index</span>
                <span className="rounded-full border border-line bg-subtle px-2 py-0.5 text-[10px] tracking-normal normal-case text-ink-muted">
                  {repoSyncState === 'live'
                    ? '● Synced with GitHub API'
                    : repoSyncState === 'loading'
                      ? 'Syncing…'
                      : 'Curated snapshot'}
                </span>
              </div>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                All Public Repositories
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Every new public repo pushed to{' '}
                <code className="font-mono text-xs text-ink">@{PROFILE.handle}</code> automatically
                appears here.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
                <input
                  type="text"
                  value={repoQuery}
                  onChange={(e) => setRepoQuery(e.target.value)}
                  placeholder="Filter repositories…"
                  className="w-52 rounded-md border border-line bg-surface py-1.5 pr-3 pl-8 text-xs text-ink placeholder-ink-faint outline-none focus:border-line-strong"
                />
              </div>
              <button
                type="button"
                onClick={() => setHideForks(!hideForks)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  hideForks
                    ? 'border-ink bg-subtle text-ink'
                    : 'border-line bg-surface text-ink-muted hover:text-ink'
                }`}
              >
                Original only
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="divide-y divide-line">
              {filteredRepos.length === 0 ? (
                <div className="px-6 py-10 text-center text-xs text-ink-muted">
                  No repositories match &ldquo;{repoQuery}&rdquo;.
                </div>
              ) : (
                filteredRepos.map((repo) => {
                  const dotColor = LANG_COLORS[repo.language] || '#8a877d'
                  return (
                    <div
                      key={repo.name}
                      className="group flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-subtle/60 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={`https://github.com/${PROFILE.handle}/${repo.name}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-sm font-semibold text-ink transition-colors group-hover:text-accent"
                          >
                            {repo.name}
                          </a>
                          {repo.fork && (
                            <span className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                              fork
                            </span>
                          )}
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-positive/30 bg-positive/10 px-2 py-0.5 text-[11px] font-medium text-positive hover:bg-positive/15"
                            >
                              Live
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {repo.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs text-ink-faint">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: dotColor }}
                          />
                          {repo.language}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star className="h-3 w-3" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <GitFork className="h-3 w-3" />
                          {repo.forks_count}
                        </span>
                        <span className="w-16 text-right font-mono text-[11px]">
                          {formatMonthYear(repo.pushed_at)}
                        </span>
                        <a
                          href={`https://github.com/${PROFILE.handle}/${repo.name}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${repo.name} on GitHub`}
                          className="rounded border border-line bg-canvas p-1.5 text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </section>

        {/* Technical Stack & Capabilities */}
        <section id="stack" className="scroll-mt-20 space-y-5">
          <div>
            <div className="font-mono text-xs font-medium tracking-wider uppercase text-accent">
              03 / Capabilities
            </div>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Engineering Stack
            </h2>
          </div>

          <div className="grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
            {STACK_GROUPS.map((grp, idx) => (
              <div key={grp.title} className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-tight text-ink">
                  {idx === 0 ? (
                    <Terminal className="h-4 w-4 text-accent" />
                  ) : idx === 1 ? (
                    <Layers className="h-4 w-4 text-accent" />
                  ) : (
                    <Globe className="h-4 w-4 text-accent" />
                  )}
                  <span>{grp.title}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {grp.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-line bg-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-line bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-8 w-8 rounded-full border border-line object-cover"
            />
            <div>
              <div className="font-medium text-ink">
                {PROFILE.name} <span className="font-mono text-ink-faint">@{PROFILE.handle}</span>
              </div>
              <div className="text-[11px] text-ink-faint">
                Built with React 19, TypeScript & Tailwind v4 · Hosted on GitHub Pages
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.gnoProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              Gno.land Realm
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="text-line-strong">·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            {PROFILE.xUrl && (
              <>
                <span className="text-line-strong">·</span>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  X (Twitter)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </>
            )}
            {PROFILE.email && (
              <>
                <span className="text-line-strong">·</span>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-ink">
                  Email
                </a>
              </>
            )}
          </div>
        </div>
      </footer>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </div>
  )
}
