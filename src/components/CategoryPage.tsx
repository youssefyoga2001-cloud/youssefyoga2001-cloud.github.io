import { useCallback, useState } from 'react'

import { type Category, type Project } from '../content'
import { ProjectModal } from './ProjectModal'
import { ProjectTile } from './ProjectTile'

export function CategoryPage({ category }: { category: Category }) {
  const [active, setActive] = useState<Project | null>(null)
  // Stable so the modal's focus/scroll-lock effect does not re-run on every render.
  const close = useCallback(() => setActive(null), [])

  const count = category.projects.length

  return (
    <section className="relative z-1 min-h-dvh bg-black px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-32 md:px-10">
      <div className="mx-auto max-w-6xl">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 text-[14px] text-white/60 transition-colors duration-200 hover:text-white sm:text-[16px]"
        >
          <svg
            width="11"
            height="9"
            viewBox="0 0 11 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M11 4.5H2M5 1L1.5 4.5 5 8" />
          </svg>
          All projects
        </a>

        <div className="mb-12 mt-6 flex items-baseline justify-between gap-6 border-b border-white/15 pb-6 sm:mb-16">
          <div>
            <h1
              className="text-[36px] tracking-tight text-white sm:text-[56px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {category.title}
            </h1>
            <p className="mt-2 max-w-xl text-[15px] text-white/60 sm:text-[17px]">
              {category.blurb}
            </p>
          </div>
          <span className="shrink-0 text-[14px] tabular-nums text-white/50 sm:text-[16px]">
            {count} {count === 1 ? 'film' : 'films'}
          </span>
        </div>

        {/*
          CSS columns rather than a grid: these categories mix 16:9 and 9:16 clips, and a
          grid would stretch every row to the tallest tile in it. Masonry keeps each clip
          at its own aspect ratio with no gaps and no JS.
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

      <ProjectModal
        project={active}
        subtitle={active?.category ?? category.title}
        onClose={close}
      />
    </section>
  )
}
