import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode2,
  FileText,
  Folder,
  GitFork,
  Github,
  Globe,
  Loader2,
  Star,
  Terminal,
  X,
} from 'lucide-react'
import { LANG_COLORS, PROFILE, type RepoItem } from '../data/projects'

interface RepoFileEntry {
  name: string
  path: string
  type: 'dir' | 'file' | string
  size: number
  html_url: string
}

interface RepoDetailsCache {
  readme: string | null
  languages: Array<{ name: string; pct: number; color: string }>
  files: RepoFileEntry[]
  defaultBranch: string
}

const detailsCache = new Map<string, RepoDetailsCache>()

function decodeBase64Utf8(b64: string): string {
  const clean = b64.replace(/\s+/g, '')
  const bin = atob(clean)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i)
  }
  return new TextDecoder('utf-8').decode(bytes)
}

/**
 * Strip raw HTML wrapper tags (like <div align="center">, raw <img> badges) so READMEs
 * render cleanly through safe ReactMarkdown while preserving readable headings/text.
 */
function sanitizeMarkdownForPreview(md: string, repoName: string, branch: string): string {
  const rawBase = `https://raw.githubusercontent.com/${PROFILE.handle}/${repoName}/${branch}/`

  return (
    md
      // Convert HTML headings to Markdown headings
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
      // Convert HTML <img> tags to standard Markdown images
      .replace(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi, (_m, src: string) => {
        if (src.includes('shields.io')) return ''
        return `\n![](${src})\n`
      })
      // Remove pure shields.io markdown badge lines
      .replace(/^\s*\[?!\[[^\]]*\]\(https:\/\/img\.shields\.io[^)]*\)\]?(?:\([^)]*\))?\s*$/gim, '')
      // Strip remaining layout tags like <div ...>, </div>, <p ...>, </p>, <br/>
      .replace(/<\/?(?:div|p|span|center|br|details|summary|a)[^>]*>/gi, '')
      // Rewrite relative markdown image paths to raw GitHub URLs
      .replace(/!\[([^\]]*)\]\((?!https?:\/\/|data:)([^)]+)\)/g, (_m, alt: string, rel: string) => {
        const cleaned = rel.replace(/^\.?\//, '')
        return `![${alt}](${rawBase}${cleaned})`
      })
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  )
}

function formatBytes(bytes: number): string {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface Props {
  project: RepoItem
  onClose: () => void
}

export function ProjectModal({ project, onClose }: Props) {
  const images = project.gallery?.length
    ? project.gallery
    : project.coverImage && project.coverImage.startsWith('/')
      ? [{ src: project.coverImage, caption: project.description }]
      : []

  const [imgIdx, setImgIdx] = useState(0)
  const [tab, setTab] = useState<'overview' | 'files'>('overview')
  const [loading, setLoading] = useState(!detailsCache.has(project.name))
  const [details, setDetails] = useState<RepoDetailsCache | null>(
    () => detailsCache.get(project.name) || null,
  )
  const [copiedClone, setCopiedClone] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (images.length > 1) {
        if (e.key === 'ArrowRight') setImgIdx((i) => (i + 1) % images.length)
        if (e.key === 'ArrowLeft') setImgIdx((i) => (i - 1 + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [images.length, onClose])

  useEffect(() => {
    if (detailsCache.has(project.name)) {
      const cached = detailsCache.get(project.name)!
      setDetails(cached)
      setLoading(false)
      if (!cached.readme && cached.files.length > 0) setTab('files')
      return
    }

    let active = true
    setLoading(true)
    const headers = { Accept: 'application/vnd.github+json' }
    const baseApi = `https://api.github.com/repos/${PROFILE.handle}/${project.name}`

    Promise.all([
      fetch(`${baseApi}/readme`, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${baseApi}/languages`, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${baseApi}/contents`, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([readmeRes, langRes, contentsRes]) => {
      if (!active) return

      let defaultBranch = 'main'
      if (readmeRes?.download_url && typeof readmeRes.download_url === 'string') {
        const m = readmeRes.download_url.match(/githubusercontent\.com\/[^/]+\/[^/]+\/([^/]+)\//)
        if (m) defaultBranch = m[1]
      }

      let readmeText: string | null = null
      if (readmeRes?.content) {
        try {
          const decoded = decodeBase64Utf8(readmeRes.content)
          readmeText = sanitizeMarkdownForPreview(decoded, project.name, defaultBranch)
        } catch {
          readmeText = null
        }
      }

      let languages: Array<{ name: string; pct: number; color: string }> = []
      if (langRes && typeof langRes === 'object') {
        const entries = Object.entries(langRes as Record<string, number>)
        const total = entries.reduce((sum, [, n]) => sum + n, 0)
        if (total > 0) {
          languages = entries
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([name, bytes]) => ({
              name,
              pct: Number(((bytes / total) * 100).toFixed(1)),
              color: LANG_COLORS[name] || '#8c897f',
            }))
        }
      }

      let files: RepoFileEntry[] = []
      if (Array.isArray(contentsRes)) {
        files = (contentsRes as RepoFileEntry[]).sort((a, b) => {
          if (a.type !== b.type) return a.type === 'dir' ? -1 : 1
          return a.name.localeCompare(b.name)
        })
      }

      const result: RepoDetailsCache = { readme: readmeText, languages, files, defaultBranch }
      detailsCache.set(project.name, result)
      setDetails(result)
      setLoading(false)
      if (!readmeText && files.length > 0) {
        setTab('files')
      }
    })

    return () => {
      active = false
    }
  }, [project.name])

  const cloneCmd = `git clone https://github.com/${PROFILE.handle}/${project.name}.git`

  function copyClone() {
    navigator.clipboard?.writeText(cloneCmd)
    setCopiedClone(true)
    setTimeout(() => setCopiedClone(false), 1500)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-faint">
              <span>
                {PROFILE.handle}/{project.name}
              </span>
              {project.note && (
                <>
                  <span>·</span>
                  <span className="text-ink-muted">{project.note}</span>
                </>
              )}
            </div>
            <h2 className="mt-1 truncate text-lg font-semibold tracking-tight text-ink">
              {project.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded bg-ink px-3 py-1.5 text-xs font-medium text-surface hover:opacity-90"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.gnoweb && (
              <a
                href={project.gnoweb}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-line bg-subtle px-2.5 py-1.5 text-xs font-medium text-ink hover:border-line-strong"
              >
                <Globe className="h-3.5 w-3.5 text-ink-muted" />
                gnoweb
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-line bg-subtle px-2.5 py-1.5 text-xs font-medium text-ink hover:border-line-strong"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close review drawer"
              className="rounded border border-line bg-subtle p-1.5 text-ink-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Screenshot Carousel (if project has screenshots) */}
          {images.length > 0 && (
            <div className="space-y-2">
              <div className="relative overflow-hidden rounded-lg border border-line bg-canvas">
                <img
                  src={images[imgIdx].src}
                  alt={images[imgIdx].caption}
                  className="aspect-video w-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-1.5 text-white hover:bg-black/85"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-1.5 text-white hover:bg-black/85"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute right-2.5 bottom-2.5 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] text-white">
                      {imgIdx + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                <span className="truncate">{images[imgIdx].caption}</span>
                {images.length > 1 && (
                  <div className="flex shrink-0 items-center gap-1">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        aria-label={`Screenshot ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === imgIdx ? 'w-4 bg-ink' : 'w-1.5 bg-line-strong'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Concise Summary + Topics */}
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-ink-muted">{project.description}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                <GitFork className="h-3 w-3" />
                {project.forks}
              </span>
              {project.topics.map((t) => (
                <span
                  key={t}
                  className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Live Language Composition Bar */}
          {details && details.languages.length > 0 && (
            <div className="space-y-2 rounded-lg border border-line bg-canvas p-3.5">
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                {details.languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                    title={`${lang.name} ${lang.pct}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-muted">
                {details.languages.map((lang) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5 font-mono">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-ink">{lang.name}</span>
                    <span className="text-ink-faint">{lang.pct}%</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 1-Click Clone Bar */}
          <div className="flex items-center justify-between gap-2 rounded-md border border-line bg-canvas px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-ink-muted">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
              <span className="truncate">{cloneCmd}</span>
            </div>
            <button
              type="button"
              onClick={copyClone}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-line bg-subtle px-2 py-1 text-[11px] font-medium text-ink-muted hover:text-ink"
            >
              {copiedClone ? (
                <Check className="h-3 w-3 text-positive" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copiedClone ? 'Copied' : 'Copy'}
            </button>
          </div>

          {/* Overview (README.md) vs Files Explorer Tabs */}
          <div className="rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-3 pt-2 text-xs">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setTab('overview')}
                  className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 pt-1 font-medium transition-colors ${
                    tab === 'overview'
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  README
                </button>
                <button
                  type="button"
                  onClick={() => setTab('files')}
                  className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 pt-1 font-medium transition-colors ${
                    tab === 'files'
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  <Folder className="h-3.5 w-3.5" />
                  Files{details?.files.length ? ` (${details.files.length})` : ''}
                </button>
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="pb-2 font-mono text-[11px] text-ink-faint hover:text-ink"
              >
                View full on GitHub ↗
              </a>
            </div>

            <div className="p-5">
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-10 text-xs text-ink-muted">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading repository details from GitHub…
                </div>
              ) : tab === 'overview' ? (
                details?.readme ? (
                  <div className="readme-prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{details.readme}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-ink-muted">
                    No <code className="font-mono">README.md</code> in this repository yet. Switch
                    to the{' '}
                    <button
                      type="button"
                      onClick={() => setTab('files')}
                      className="font-medium text-ink underline underline-offset-2"
                    >
                      Files
                    </button>{' '}
                    tab to inspect its structure.
                  </div>
                )
              ) : details && details.files.length > 0 ? (
                <ul className="divide-y divide-line text-xs">
                  {details.files.map((entry) => (
                    <li key={entry.path}>
                      <a
                        href={entry.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 py-2 transition-colors hover:text-ink"
                      >
                        <span className="inline-flex min-w-0 items-center gap-2.5 font-mono text-ink-muted hover:text-ink">
                          {entry.type === 'dir' ? (
                            <Folder className="h-3.5 w-3.5 shrink-0 text-accent" />
                          ) : (
                            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                          )}
                          <span className="truncate text-ink">{entry.name}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-ink-faint">
                          {entry.type === 'dir' ? 'dir' : formatBytes(entry.size)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-6 text-center text-xs text-ink-muted">
                  Unable to load file listing right now.
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
