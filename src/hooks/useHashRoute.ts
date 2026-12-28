import { useEffect, useState } from 'react'

/**
 * Minimal hash router.
 *
 * Category pages live at `#/<slug>`. Hash routing rather than real paths because it needs
 * no server-side rewrite, so it behaves the same on Vercel, GitHub Pages, `vite preview`
 * and under any base sub-path. The leading slash is what separates a route from a plain
 * in-page anchor, so the existing `#projects` / `#about` / `#contact` links still scroll.
 *
 * Returns the slug, or null when the current hash is an anchor or empty.
 */
export function useHashRoute() {
  const read = () => {
    const hash = window.location.hash
    return hash.startsWith('#/') ? hash.slice(2) : null
  }

  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

/** Href for a category page, for use in a plain <a>. */
export const categoryHref = (slug: string) => `#/${slug}`
