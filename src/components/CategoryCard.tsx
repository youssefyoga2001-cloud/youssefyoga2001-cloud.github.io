import { asset, dimsFor, posterFor, type Category } from '../content'
import { categoryHref } from '../hooks/useHashRoute'
import { useHoverPreview } from '../hooks/useHoverPreview'
import { useInViewport } from '../hooks/useInViewport'
import { useMediaQuery } from '../hooks/useMediaQuery'

/**
 * Prefers a landscape clip for the cover. An all-vertical category keeps its own shape
 * instead — the card takes the cover's true ratio rather than forcing every cover into
 * one box, so no cover is ever cropped.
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
  const [width, height] = dimsFor(cover)

  return (
    <article ref={articleRef} className="group mb-12 break-inside-avoid md:mb-16">
      <a
        href={categoryHref(category.slug)}
        onMouseEnter={hasFinePointer ? start : undefined}
        onMouseLeave={hasFinePointer ? stop : undefined}
        onFocus={hasFinePointer ? start : undefined}
        onBlur={hasFinePointer ? stop : undefined}
        aria-label={`${category.title}, ${count} ${count === 1 ? 'film' : 'films'}`}
        className="relative block w-full overflow-hidden border border-ivory/10 bg-pitch transition-colors duration-500 group-hover:border-gold/30"
      >
        <div className="w-full" style={{ aspectRatio: `${width} / ${height}` }}>
          {/* Poster paints immediately; the video fades over it once hover starts. */}
          <img
            src={posterFor(cover)}
            alt=""
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            width={width}
            height={height}
            className="h-full w-full object-contain brightness-[0.72] transition-[filter] duration-700 group-hover:brightness-100"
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
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                playing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 border border-ivory/20 bg-obsidian/75 px-3 py-[6px] font-display text-[10px] uppercase tracking-[0.2em] text-ivory"
        >
          {count} {count === 1 ? 'film' : 'films'}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 border border-gold/40 bg-obsidian/75 px-3 py-[6px] font-display text-[10px] uppercase tracking-[0.2em] text-gold transition-colors duration-300 group-hover:border-blood group-hover:bg-blood group-hover:text-ivory"
        >
          View
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M0 4.5h9M6 1l3.5 3.5L6 8" />
          </svg>
        </span>
      </a>

      <div className="mt-5">
        <div
          aria-hidden="true"
          className="h-px w-8 bg-blood transition-all duration-500 group-hover:w-24"
        />
        {/*
          The index sits here rather than over the cover: gold on a bright frame fell
          well under a readable contrast.
        */}
        <div className="mt-4 flex items-baseline gap-4">
          <span className="shrink-0 font-display text-[10px] tabular-nums tracking-[0.3em] text-gold">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display text-[21px] tracking-[0.07em] text-ivory transition-colors duration-300 group-hover:text-white sm:text-[25px]">
            {category.title}
          </h3>
        </div>
        <p className="mt-2 text-[16px] font-light leading-relaxed text-stone sm:text-[18px]">
          {category.blurb}
        </p>
      </div>
    </article>
  )
}
