import { useCallback, useState } from 'react'

import { CATEGORIES, type Category, type Project } from '../content'
import { categoryHref } from '../hooks/useHashRoute'
import { ProjectModal } from './ProjectModal'
import { ProjectTile } from './ProjectTile'

export function CategoryPage({ category }: { category: Category }) {
  const [active, setActive] = useState<Project | null>(null)
  // Stable so the modal's focus/scroll-lock effect does not re-run on every render.
  const close = useCallback(() => setActive(null), [])

  const count = category.projects.length
  const position = CATEGORIES.findIndex((entry) => entry.slug === category.slug)
  // Wraps, so the last category leads back round to the first rather than dead-ending.
  const next = CATEGORIES[(position + 1) % CATEGORIES.length]
  const numeral = String(position + 1).padStart(2, '0')

  return (
    <>
      <header className="relative overflow-hidden border-b border-ivory/10 bg-obsidian px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 md:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full"
          style={{
            background:
              'radial-gradient(760px 420px at 16% 118%, rgba(107,15,20,0.5), rgba(11,11,11,0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 select-none font-display leading-[0.8] text-ivory/[0.04] md:right-16"
          style={{ fontSize: 'min(300px, 26vw)' }}
        >
          {numeral}
        </div>

        <div className="relative mx-auto max-w-6xl">
          <a
            href="#projects"
            className="inline-flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.3em] text-stone transition-colors duration-300 hover:text-ivory"
          >
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M11 4.5H2M5 1L1.5 4.5 5 8" />
            </svg>
            All work
          </a>

          <div className="mt-11 font-display text-[10px] uppercase tracking-[0.38em] text-gold">
            {category.slug === 'self-projects' ? 'Self-initiated' : 'Client commission'}
            &nbsp;·&nbsp; {numeral}
          </div>

          <h1 className="mt-5 font-display text-[36px] leading-[1.06] tracking-[0.08em] text-ivory sm:text-[62px]">
            {category.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-6">
            <p className="max-w-[46ch] text-[18px] font-light italic leading-relaxed text-ash sm:text-[21px]">
              {category.blurb}
            </p>
            <div>
              <div className="font-display text-[28px] leading-none text-gold">
                {String(count).padStart(2, '0')}
              </div>
              <div className="mt-2 font-display text-[10px] uppercase tracking-[0.24em] text-stone">
                {count === 1 ? 'Film' : 'Films'}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="relative min-h-dvh bg-obsidian px-5 pb-10 pt-16 sm:px-8 sm:pt-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          {/*
            CSS columns rather than a grid: these categories mix 16:9 and 9:16 clips, and
            a grid would stretch every row to the tallest tile in it. Masonry keeps each
            clip at its own aspect ratio with no gaps and no JS.
          */}
          <div className="columns-1 gap-x-8 md:columns-2">
            {category.projects.map((project, index) => (
              <ProjectTile
                key={project.id}
                project={project}
                index={index}
                subtitle={project.category}
                onOpen={setActive}
              />
            ))}
          </div>
        </div>
      </section>

      <nav
        aria-label="More work"
        className="border-t border-ivory/10 bg-obsidian px-5 py-14 sm:px-8 md:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div>
            <div className="font-display text-[10px] uppercase tracking-[0.3em] text-stone">
              Next
            </div>
            <a
              href={categoryHref(next.slug)}
              className="mt-3 inline-flex items-center gap-4 font-display text-[24px] tracking-[0.07em] text-ivory transition-colors duration-300 hover:text-gold sm:text-[34px]"
            >
              {next.title}
              <svg width="18" height="11" viewBox="0 0 11 9" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <path d="M0 4.5h9M6 1l3.5 3.5L6 8" />
              </svg>
            </a>
          </div>
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center border border-ivory/15 px-8 font-display text-[11px] uppercase tracking-[0.26em] text-stone transition-colors duration-300 hover:border-gold hover:text-ivory"
          >
            All work
          </a>
        </div>
      </nav>

      <ProjectModal
        project={active}
        subtitle={active?.category ?? category.title}
        onClose={close}
      />
    </>
  )
}
