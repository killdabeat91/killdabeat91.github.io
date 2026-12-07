import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Github, Globe, X } from 'lucide-react'
import type { FeaturedProject } from '../data/projects'

interface Props {
  project: FeaturedProject
  onClose: () => void
}

export function ProjectModal({ project, onClose }: Props) {
  const images = project.gallery?.length
    ? project.gallery
    : project.coverImage
      ? [{ src: project.coverImage, caption: project.tagline }]
      : []

  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (images.length > 1) {
        if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % images.length)
        if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [images.length, onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="rounded border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink">
                {project.badge}
              </span>
              <span>·</span>
              <span className="font-mono">{project.year}</span>
              <span>·</span>
              <span className="text-positive">{project.status}</span>
            </div>
            <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
            <p className="text-xs text-ink-muted">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md border border-line bg-subtle p-1.5 text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {images.length > 0 && (
            <div className="space-y-2.5">
              <div className="relative overflow-hidden rounded-lg border border-line bg-canvas">
                <img
                  src={images[idx].src}
                  alt={images[idx].caption}
                  className="aspect-video w-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2 text-white backdrop-blur-xs transition-colors hover:bg-black/85"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIdx((i) => (i + 1) % images.length)}
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2 text-white backdrop-blur-xs transition-colors hover:bg-black/85"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white">
                      {idx + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ink-muted">{images[idx].caption}</p>
                {images.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIdx(i)}
                        aria-label={`View screenshot ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === idx ? 'w-5 bg-accent' : 'w-1.5 bg-line-strong hover:bg-ink-muted'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <p className="text-sm leading-relaxed text-ink-muted">{project.description}</p>

          <div>
            <h4 className="mb-2 font-mono text-xs font-medium tracking-wide uppercase text-ink-faint">
              Key Engineering Highlights
            </h4>
            <ul className="space-y-1.5 text-sm text-ink">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <span
                key={t}
                className="rounded border border-line bg-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-subtle/50 px-6 py-3.5">
          {project.links.gnoweb && (
            <a
              href={project.links.gnoweb}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
            >
              <Globe className="h-3.5 w-3.5" />
              gnoweb Realm
              <ExternalLink className="h-3 w-3 text-ink-faint" />
            </a>
          )}
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
          >
            <Github className="h-3.5 w-3.5" />
            Source Code
            <ExternalLink className="h-3 w-3 text-ink-faint" />
          </a>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-xs font-medium text-surface transition-opacity hover:opacity-90"
            >
              Launch Live App
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
