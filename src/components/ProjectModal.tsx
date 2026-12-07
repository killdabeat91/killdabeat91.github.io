import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import type { RepoItem } from '../data/projects'

interface Props {
  project: RepoItem
  onClose: () => void
}

export function ProjectModal({ project, onClose }: Props) {
  const images = project.gallery?.length
    ? project.gallery
    : project.coverImage
      ? [{ src: project.coverImage, caption: project.description }]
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-ink">{project.title}</h3>
            {images[idx] && <p className="truncate text-xs text-ink-muted">{images[idx].caption}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-line bg-subtle px-2.5 py-1 text-xs font-medium text-ink hover:border-line-strong"
              >
                Live
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="rounded border border-line bg-subtle p-1 text-ink-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {images.length > 0 && (
          <div className="relative bg-canvas">
            <img
              src={images[idx].src}
              alt={images[idx].caption}
              className="max-h-[72vh] w-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white hover:bg-black/85"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % images.length)}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white hover:bg-black/85"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="absolute right-3 bottom-3 rounded bg-black/70 px-2 py-0.5 font-mono text-xs text-white">
                  {idx + 1} / {images.length}
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
