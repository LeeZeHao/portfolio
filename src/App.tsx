import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Other from './sections/Other'
import { aboutSearchItems } from './sections/About.data'
import { experienceSearchItems } from './sections/Experience.data'
import { projectSearchItems } from './sections/Projects.data'
import { skillsSearchItems } from './sections/Skills.data'
import { otherSearchItems } from './sections/Other.data'
import { matchesSearch } from './utils/search.ts'
import './App.css'

const sections = [
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'skills', title: 'Skills' },
  { id: 'other', title: 'Other' },
]

const searchItems = [...aboutSearchItems, ...experienceSearchItems, ...projectSearchItems, ...skillsSearchItems, ...otherSearchItems]

function App() {
  const [query, setQuery] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const searchTerm = query.trim().toLowerCase()
  const results = searchItems.filter((section) =>
    matchesSearch(section.searchText, query),
  )

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialogRef.current?.open) {
          dialogRef.current.close()
        } else {
          dialogRef.current?.showModal()
          inputRef.current?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  function openSearch() {
    dialogRef.current?.showModal()
    inputRef.current?.focus()
  }

  function jumpToSection(id: string) {
    dialogRef.current?.close()
    window.location.assign(`#${id}`)
    document.getElementById(id)?.focus({ preventScroll: true })
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (results[0]) jumpToSection(results[0].id)
  }

  function handleResultKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = Array.from(
      event.currentTarget.querySelectorAll<HTMLAnchorElement>('.search-result'),
    )
    if (!links.length) return
    event.preventDefault()
    const current = links.findIndex((link) => link === document.activeElement)
    if (current === -1) {
      links[event.key === 'ArrowDown' ? 0 : links.length - 1].focus()
    } else {
      const next = current + (event.key === 'ArrowDown' ? 1 : -1)
      if (next < 0 || next >= links.length) inputRef.current?.focus()
      else links[next].focus()
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#about" aria-label="Lee Ze Hao, home">
            Lee Ze Hao
          </a>

          <nav className="section-nav" aria-label="Main navigation">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </nav>

          <button
            className="search-trigger"
            type="button"
            onClick={openSearch}
            aria-label="Search this site (Control or Command K)"
            aria-haspopup="dialog"
            aria-controls="search-dialog"
          >
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <kbd aria-hidden="true">⌘K</kbd>
          </button>
        </div>
      </header>

      <main id="main-content" className="page-content" tabIndex={-1}>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Other />
      </main>

      <dialog
        ref={dialogRef}
        id="search-dialog"
        className="search-dialog"
        aria-label="Search this site"
        onClose={() => setQuery('')}
        onKeyDown={handleResultKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        <div className="search-panel">
          <form className="search-form" role="search" onSubmit={handleSearch}>
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <label className="sr-only" htmlFor="site-search">Search sections</label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              placeholder="Search..."
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-controls="search-results"
            />
            <button
              type="button"
              className="search-close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close search"
            >
              ESC
            </button>
          </form>

          <div className="search-results" id="search-results">
            <h2 className="search-heading">{searchTerm ? 'Search results' : 'Jump to'}</h2>
            <p className="sr-only" role="status">
              {results.length} {results.length === 1 ? 'section' : 'sections'} found.
            </p>
            {results.length > 0 ? (
              <ul>
                {results.map((section) => (
                  <li key={section.id}>
                    <a
                      className="search-result"
                      href={`#${section.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        jumpToSection(section.id)
                      }}
                    >
                      <span className="result-dot" aria-hidden="true" />
                      <span className="result-text">
                        <span className="result-title">{section.title}</span>
                        <span className="result-detail">{section.content}</span>
                      </span>
                      <span className="result-enter" aria-hidden="true">↵</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="search-empty">No matching sections. Try “About” or “Lee Ze Hao”.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}

export default App
