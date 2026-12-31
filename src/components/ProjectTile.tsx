import { asset, dimsFor, posterFor, type Project } from '../content'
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

  const label = subtitle ?? project.category
  // The box takes the clip's own ratio, so the poster is shown whole — no crop and no
  // letterbox. object-contain then holds even if a poster is ever regenerated at a
  // ratio that no longer matches its clip.
  const [width, height] = dimsFor(project)

  return (
    <article ref={articleRef} className="group mb-12 break-inside-avoid md:mb-16">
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
        className="relative block w-full cursor-pointer overflow-hidden border border-ivory/10 bg-pitch transition-colors duration-500 group-hover:border-gold/30"
      >
        <div className="w-full" style={{ aspectRatio: `${width} / ${height}` }}>
          {/* Poster paints immediately; the video fades over it once hover starts. */}
          <img
            src={posterFor(project)}
            alt=""
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            width={width}
            height={height}
            className="h-full w-full object-contain brightness-[0.82] transition-[filter] duration-700 group-hover:brightness-100"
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
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                playing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 border border-gold/40 bg-obsidian/75 px-3 py-[6px] font-display text-[10px] uppercase tracking-[0.2em] text-gold transition-opacity duration-300 ${
            playing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <svg width="8" height="9" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true">
            <path d="M0 0l9 5-9 5z" />
          </svg>
          Play
        </span>
      </button>

      <div className="mt-5">
        <div
          aria-hidden="true"
          className="h-px w-8 bg-blood transition-all duration-500 group-hover:w-20"
        />
        {/*
          The index sits here rather than over the poster: gold on a bright frame fell
          well under a readable contrast, and no scrim fixed that without muddying the
          image.
        */}
        <div className="mt-4 flex items-baseline gap-4">
          <span className="shrink-0 font-display text-[10px] tabular-nums tracking-[0.3em] text-gold">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="flex-1 font-display text-[19px] tracking-[0.07em] text-ivory sm:text-[22px]">
            {project.title}
          </h3>
          <span className="shrink-0 font-display text-[10px] tabular-nums tracking-[0.22em] text-stone">
            {project.year}
          </span>
        </div>
        {label && <p className="mt-1 text-[16px] font-light text-stone sm:text-[17px]">{label}</p>}
      </div>
    </article>
  )
}
