import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  GitFork,
  Github,
  Moon,
  Search,
  Star,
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

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function yearOf(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear())
}

export default function App() {
  const [dark, setDark] = useState(true)
  const [repos, setRepos] = useState<RepoItem[]>(() => normalizeRepos(FALLBACK_SNAPSHOT))
  const [synced, setSynced] = useState<'loading' | 'live' | 'cached'>('loading')
  const [query, setQuery] = useState('')
  const [hideForks, setHideForks] = useState(true)
  const [previewProject, setPreviewProject] = useState<RepoItem | null>(null)
  const [copiedAddr, setCopiedAddr] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Automatically sync every public repository from GitHub API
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

  const featuredProjects = useMemo(() => {
    return repos
      .filter((r) => r.featured)
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
      })
  }, [repos])

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase()
    return repos.filter((r) => {
      if (hideForks && r.fork) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q) ||
        r.topics.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [repos, query, hideForks])

  function copyAddr() {
    navigator.clipboard?.writeText(PROFILE.gnoAddress)
    setCopiedAddr(true)
    setTimeout(() => setCopiedAddr(false), 1500)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-6 w-6 rounded-full border border-line object-cover"
            />
            <span>{PROFILE.name}</span>
          </a>

          <div className="flex items-center gap-4 text-xs">
            <nav className="hidden items-center gap-5 text-ink-muted sm:flex">
              <a href="#featured" className="hover:text-ink">
                Featured
              </a>
              <a href="#repositories" className="hover:text-ink">
                Repositories
              </a>
            </nav>

            <div className="flex items-center gap-2">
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
                className="inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 font-medium text-ink hover:border-line-strong"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        {/* Clean Minimal Intro */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-ink-faint">
            <span>@{PROFILE.handle}</span>
            <span>·</span>
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {PROFILE.bio}
          </h1>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded bg-ink px-3.5 py-2 font-medium text-surface hover:opacity-90"
            >
              <Github className="h-3.5 w-3.5" />
              github.com/{PROFILE.handle}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={PROFILE.gnoRealmUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-line bg-surface px-3 py-2 font-medium text-ink hover:border-line-strong"
            >
              Gno.land Realm
              <ArrowUpRight className="h-3 w-3 text-ink-faint" />
            </a>
            <button
              type="button"
              onClick={copyAddr}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-subtle px-3 py-2 font-mono text-ink-muted hover:border-line-strong hover:text-ink"
            >
              {copiedAddr ? (
                <Check className="h-3.5 w-3.5 text-positive" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-ink-faint" />
              )}
              <span>
                {copiedAddr
                  ? 'Copied'
                  : `${PROFILE.gnoAddress.slice(0, 8)}…${PROFILE.gnoAddress.slice(-5)}`}
              </span>
            </button>
          </div>
        </section>

        {/* Featured Builds — Auto-populated from GitHub (live URL or "featured" topic) */}
        <section id="featured" className="scroll-mt-20 space-y-5">
          <div className="flex items-baseline justify-between border-b border-line pb-3">
            <h2 className="text-sm font-semibold tracking-tight text-ink">Featured Builds</h2>
            <span className="font-mono text-[11px] text-ink-faint">
              Auto-added via live URL or <code className="text-ink-muted">featured</code> topic
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
              >
                {project.coverImage && (
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="block aspect-video w-full overflow-hidden border-b border-line bg-canvas text-left"
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity hover:opacity-92"
                    />
                  </button>
                )}

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {project.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-ink-faint">
                      {project.note ? `${project.note} · ` : ''}
                      {yearOf(project.pushedAt)}
                    </span>
                  </div>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  {project.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.topics.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3 text-xs">
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
                      >
                        Live App
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.gnoweb && (
                      <a
                        href={project.gnoweb}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink-muted hover:text-ink"
                      >
                        gnoweb
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                    >
                      Source
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.gallery && project.gallery.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="ml-auto font-mono text-[11px] text-ink-faint hover:text-ink"
                      >
                        {project.gallery.length} screens
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* All Public Repositories — 100% Auto-Synced */}
        <section id="repositories" className="scroll-mt-20 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <h2 className="text-sm font-semibold tracking-tight text-ink">
                All Repositories ({filteredRepos.length})
              </h2>
              <span className="font-mono text-[11px] text-ink-faint">
                {synced === 'live'
                  ? '· synced live'
                  : synced === 'loading'
                    ? '· syncing…'
                    : '· cached'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search…"
                  className="w-44 rounded border border-line bg-surface py-1 pr-2.5 pl-8 text-xs text-ink placeholder-ink-faint outline-none focus:border-line-strong"
                />
              </div>
              <button
                type="button"
                onClick={() => setHideForks(!hideForks)}
                className={`rounded border px-2.5 py-1 text-xs transition-colors ${
                  hideForks
                    ? 'border-line-strong bg-subtle font-medium text-ink'
                    : 'border-line bg-surface text-ink-muted hover:text-ink'
                }`}
              >
                {hideForks ? 'Original' : 'All'}
              </button>
            </div>
          </div>

          <div className="divide-y divide-line rounded-lg border border-line bg-surface">
            {filteredRepos.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-ink-muted">
                No matching repositories.
              </div>
            ) : (
              filteredRepos.map((repo) => {
                const dot = LANG_COLORS[repo.language] || '#8c897f'
                return (
                  <div
                    key={repo.name}
                    className="flex flex-col justify-between gap-2 px-4 py-3.5 transition-colors hover:bg-subtle/50 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-sm font-medium text-ink hover:underline"
                        >
                          {repo.name}
                        </a>
                        {repo.fork && (
                          <span className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                            fork
                          </span>
                        )}
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 font-mono text-[11px] text-positive hover:underline"
                          >
                            live
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                        {repo.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 text-xs text-ink-faint">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dot }} />
                        {repo.language}
                      </span>
                      {(repo.stars > 0 || repo.forks > 0) && (
                        <span className="inline-flex items-center gap-2.5 tabular-nums">
                          {repo.stars > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {repo.stars}
                            </span>
                          )}
                          {repo.forks > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3" />
                              {repo.forks}
                            </span>
                          )}
                        </span>
                      )}
                      <span className="w-16 text-right font-mono text-[11px]">
                        {formatDate(repo.pushedAt)}
                      </span>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs text-ink-faint sm:px-6">
          <span>
            {PROFILE.name} · Auto-synced with GitHub API
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            @{PROFILE.handle} ↗
          </a>
        </div>
      </footer>

      {previewProject && (
        <ProjectModal project={previewProject} onClose={() => setPreviewProject(null)} />
      )}
    </div>
  )
}
