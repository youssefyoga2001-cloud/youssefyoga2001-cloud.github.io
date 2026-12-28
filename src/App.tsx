import { useEffect } from 'react'

import { About } from './components/About'
import { CategoryPage } from './components/CategoryPage'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Work } from './components/Work'
import { findCategory } from './content'
import { useHashRoute } from './hooks/useHashRoute'

export default function App() {
  const route = useHashRoute()
  const category = route ? findCategory(route) : null

  useEffect(() => {
    if (route) {
      // Arriving on a category page should start at its heading, not wherever the
      // index was scrolled to. Explicitly instant: the stylesheet sets `scroll-behavior:
      // smooth` for anchor links, which would otherwise animate this page change all the
      // way down the index.
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    // Coming back to the index: the browser already applied the anchor before React
    // swapped the page in, so nothing is there to scroll to yet. Do it after paint.
    const anchor = window.location.hash.slice(1)
    const target = anchor ? document.getElementById(anchor) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [route])

  return (
    <>
      <Navbar />
      <main>
        {category ? (
          <CategoryPage key={category.slug} category={category} />
        ) : (
          <>
            <Hero />
            <Work />
            <About />
            <Contact />
          </>
        )}
      </main>
    </>
  )
}
