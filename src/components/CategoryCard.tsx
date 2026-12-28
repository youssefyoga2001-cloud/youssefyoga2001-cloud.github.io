import { asset, posterFor, type Category } from '../content'
import { categoryHref } from '../hooks/useHashRoute'
import { useHoverPreview } from '../hooks/useHoverPreview'
import { useInViewport } from '../hooks/useInViewport'
import { useMediaQuery } from '../hooks/useMediaQuery'

/**
 * Prefers a landscape clip for the cover: these cards are a fixed 4:3, and cropping a
 * 9:16 film into that throws away most of the frame.
 */
const coverFor = (category: Category) =>
  category.projects.find((project) => project.orientation !== 'portrait') ??
  category.projects[0]

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  const hasFinePointer = useMediaQuery('(pointer: fine)')
  const { ref: articleRef, inViewport } = useInViewport<HTMLElement>()
  const { videoRef, playing, start, stop } = useHoverPreview()

  const cover = coverFor(category)
  const count = category.projects.length

  return (
    <article ref={articleRef} className="group">
      <a
        href={categoryHref(category.slug)}
        onMouseEnter={hasFinePointer ? start : undefined}
        onMouseLeave={hasFinePointer ? stop : undefined}
        onFocus={hasFinePointer ? start : undefined}
        onBlur={hasFinePointer ? stop : undefined}
        aria-label={`${category.title}, ${count} ${count === 1 ? 'film' : 'films'}`}
        className="relative block w-full overflow-hidden rounded-sm bg-neutral-900"
      >
        <div className="aspect-[4/3] w-full">
          {/* Poster paints immediately; the video fades over it once hover starts. */}
          <img
            src={posterFor(cover)}
            alt=""
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {inViewport && (
            <video
              ref={videoRef}
              src={asset(cover.src)}
              poster={posterFor(cover)}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-500 group-hover:scale-[1.03] ${
                playing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-black/20 transition-opacity duration-300 ${
            playing ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/40 bg-black/40 px-3 py-1 text-[12px] tabular-nums text-white backdrop-blur-sm"
        >
          {count} {count === 1 ? 'film' : 'films'}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/40 px-3 py-1 text-[12px] text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-white group-hover:text-black"
        >
          View
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M0 4.5h9M6 1l3.5 3.5L6 8" />
          </svg>
        </span>
      </a>

      <h3
        className="mt-4 text-[24px] tracking-tight text-white sm:text-[30px]"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {category.title}
      </h3>
      <p className="mt-1 text-[14px] text-white/60 sm:text-[16px]">{category.blurb}</p>
    </article>
  )
}
