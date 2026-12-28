import { asset, posterFor, type Project } from '../content'
import { useHoverPreview } from '../hooks/useHoverPreview'
import { useInViewport } from '../hooks/useInViewport'
import { useMediaQuery } from '../hooks/useMediaQuery'

export function ProjectTile({
  project,
  index,
  subtitle,
  onOpen,
}: {
  project: Project
  index: number
  /** Falls back to the category the tile sits in when the clip has no label of its own. */
  subtitle?: string
  onOpen: (project: Project) => void
}) {
  const hasFinePointer = useMediaQuery('(pointer: fine)')
  const { ref: articleRef, inViewport } = useInViewport<HTMLElement>()
  const { videoRef, playing, start, stop } = useHoverPreview()

  const portrait = project.orientation === 'portrait'
  const label = subtitle ?? project.category

  return (
    <article ref={articleRef} className="group mb-14 break-inside-avoid md:mb-20">
      <button
        type="button"
        onMouseEnter={hasFinePointer ? start : undefined}
        onMouseLeave={hasFinePointer ? stop : undefined}
        onFocus={hasFinePointer ? start : undefined}
        onBlur={hasFinePointer ? stop : undefined}
        onClick={() => {
          stop()
          onOpen(project)
        }}
        aria-label={label ? `Play ${project.title}, ${label}` : `Play ${project.title}`}
        className="relative block w-full cursor-pointer overflow-hidden rounded-sm bg-neutral-900"
      >
        <div className={`w-full ${portrait ? 'aspect-[9/16]' : 'aspect-video'}`}>
          {/* Poster paints immediately; the video fades over it once hover starts. */}
          <img
            src={posterFor(project)}
            alt=""
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            width={portrait ? 1080 : 1280}
            height={portrait ? 1920 : 720}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {inViewport && (
            <video
              ref={videoRef}
              src={asset(project.src)}
              poster={posterFor(project)}
              muted
              loop
              playsInline
              // Cheap on these faststart files: ~0.5s of video, not the whole thing.
              preload="metadata"
              className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-500 group-hover:scale-[1.03] ${
                playing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-black/10 transition-opacity duration-300 ${
            playing ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 text-[13px] tabular-nums text-white/70"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/40 px-3 py-1 text-[12px] text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-white group-hover:text-black"
        >
          <svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor">
            <path d="M0 0l9 5-9 5z" />
          </svg>
          Play
        </span>
      </button>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3
          className="text-[22px] tracking-tight text-white sm:text-[28px]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {project.title}
        </h3>
        <span className="shrink-0 text-[13px] tabular-nums text-white/50 sm:text-[15px]">
          {project.year}
        </span>
      </div>
      {label && <p className="mt-1 text-[14px] text-white/60 sm:text-[16px]">{label}</p>}
    </article>
  )
}
