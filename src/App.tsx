import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Images,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import {
  FALLBACK_SNAPSHOT,
  LANG_COLORS,
  PROFILE,
  normalizeRepos,
  type RepoItem,
} from './data/projects'
import { ProjectModal } from './components/ProjectModal'

type FilterMode = 'original' | 'live' | 'all'

function yearOf(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear())
}

function CardCover({
  repo,
  langColor,
  onClick,
}: {
  repo: RepoItem
  langColor: string
  onClick: () => void
}) {
  const [imgFailed, setImgFailed] = useState(false)

  if (repo.coverImage && !imgFailed) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="relative block aspect-video w-full overflow-hidden border-b border-line bg-subtle text-left"
      >
        <img
          src={repo.coverImage}
          alt={repo.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>
    )
  }

  return (
    <a
      href={repo.homepage || repo.githubUrl}
      target="_blank"
      rel="noreferrer"
      className="relative flex aspect-video w-full flex-col justify-between overflow-hidden border-b border-line bg-subtle/75 p-5 transition-colors group-hover:bg-subtle"
    >
      <div
        className="h-0.5 w-10 rounded-full opacity-80"
        style={{ backgroundColor: langColor }}
      />
      <div>
        <div className="font-mono text-[11px] text-ink-faint">
          {PROFILE.handle} /
        </div>
        <div className="mt-1 truncate font-mono text-base font-semibold tracking-tight text-ink">
          {repo.name}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(repo.topics.length ? repo.topics : [repo.language]).slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded border border-line bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  )
}

export default function App() {
  const [dark, setDark] = useState(true)
  const [repos, setRepos] = useState<RepoItem[]>(() => normalizeRepos(FALLBACK_SNAPSHOT))
  const [synced, setSynced] = useState<'loading' | 'live' | 'cached'>('loading')
  const [filter, setFilter] = useState<FilterMode>('original')
  const [query, setQuery] = useState('')
  const [previewProject, setPreviewProject] = useState<RepoItem | null>(null)
  const [copiedAddr, setCopiedAddr] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Auto-sync every public repo from GitHub API
  useEffect(() => {
    let active = true
    fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return
        setRepos(normalizeRepos(data))
        setSynced('live')
      })
      .catch(() => {
        if (active) setSynced('cached')
      })
    return () => {
      active = false
    }
  }, [])

  const visibleRepos = useMemo(() => {
    const q = query.trim().toLowerCase()
    return repos
      .filter((r) => {
        if (filter === 'original' && r.fork) return false
        if (filter === 'live' && !r.homepage) return false
        if (!q) return true
        return (
          r.name.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.language.toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order
        // Live projects float naturally before non-live ones, then newest push first
        if (Boolean(a.homepage) !== Boolean(b.homepage)) return a.homepage ? -1 : 1
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
      })
  }, [repos, filter, query])

  function copyAddr() {
    navigator.clipboard?.writeText(PROFILE.gnoAddress)
    setCopiedAddr(true)
    setTimeout(() => setCopiedAddr(false), 1500)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Compact Linear-Style Top Bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-6 w-6 shrink-0 rounded-full border border-line object-cover"
            />
            <span className="truncate text-sm font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-xs text-ink-faint sm:inline">
              @{PROFILE.handle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyAddr}
              title="Copy Gno.land address"
              className="hidden items-center gap-1.5 rounded border border-line bg-subtle px-2.5 py-1.5 font-mono text-[11px] text-ink-muted hover:border-line-strong hover:text-ink md:inline-flex"
            >
              {copiedAddr ? (
                <Check className="h-3 w-3 text-positive" />
              ) : (
                <Copy className="h-3 w-3 text-ink-faint" />
              )}
              <span>
                {copiedAddr
                  ? 'Copied'
                  : `${PROFILE.gnoAddress.slice(0, 7)}…${PROFILE.gnoAddress.slice(-4)}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="rounded border border-line bg-surface p-1.5 text-ink-muted hover:border-line-strong hover:text-ink"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink hover:border-line-strong"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-ink-faint" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Compact Filter + Search Toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-md border border-line bg-subtle p-0.5 text-xs">
              {(
                [
                  { id: 'original', label: 'Projects' },
                  { id: 'live', label: 'Live' },
                  { id: 'all', label: 'All Repos' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded px-2.5 py-1 font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-surface text-ink shadow-2xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-ink-faint">
              {visibleRepos.length}
              {synced === 'live' ? ' · live' : ''}
            </span>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="w-52 rounded-md border border-line bg-surface py-1.5 pr-3 pl-8 text-xs text-ink placeholder-ink-faint outline-none focus:border-line-strong"
            />
          </div>
        </div>

        {/* 3-Column Linear-Style Project Grid */}
        {visibleRepos.length === 0 ? (
          <div className="rounded-lg border border-line bg-surface px-6 py-16 text-center text-xs text-ink-muted">
            No matching repositories.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRepos.map((repo) => {
              const langColor = LANG_COLORS[repo.language] || '#8c897f'
              const hasGallery = Boolean(repo.gallery && repo.gallery.length > 1)
              return (
                <article
                  key={repo.name}
                  className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
                >
                  {/* 16:9 Preview (real screenshot, repo preview.png, or clean Linear native cover) */}
                  <CardCover
                    repo={repo}
                    langColor={langColor}
                    onClick={() => setPreviewProject(repo)}
                  />

                  {/* Compact Card Content */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={repo.homepage || repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="truncate text-sm font-semibold tracking-tight text-ink hover:underline"
                      >
                        {repo.title}
                      </a>
                      <span className="shrink-0 font-mono text-[11px] text-ink-faint">
                        {yearOf(repo.pushedAt)}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">
                      {repo.description}
                    </p>

                    {/* Clean Footer Row */}
                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line pt-3 text-xs">
                      <div className="flex items-center gap-3">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 font-medium text-positive hover:underline"
                          >
                            Live
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {repo.gnoweb && (
                          <a
                            href={repo.gnoweb}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-ink-muted hover:text-ink"
                          >
                            gnoweb
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-ink-muted hover:text-ink"
                        >
                          Code
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>

                      <div className="flex items-center gap-2.5 text-[11px] text-ink-faint">
                        {hasGallery && (
                          <button
                            type="button"
                            onClick={() => setPreviewProject(repo)}
                            title="View screenshots"
                            className="inline-flex items-center gap-1 hover:text-ink"
                          >
                            <Images className="h-3 w-3" />
                            <span>{repo.gallery!.length}</span>
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1 font-mono">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: langColor }}
                          />
                          {repo.language}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </main>

      <footer className="mt-8 border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 font-mono text-[11px] text-ink-faint sm:px-6">
          <span>@{PROFILE.handle} · auto-synced from GitHub</span>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
            github.com/{PROFILE.handle} ↗
          </a>
        </div>
      </footer>

      {previewProject && (
        <ProjectModal project={previewProject} onClose={() => setPreviewProject(null)} />
      )}
    </div>
  )
}
