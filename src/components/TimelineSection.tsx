import { useState } from 'react'
import { filterTimeline } from '../utils/filterTimeline.ts'
import type { TimelineEntry } from '../utils/filterTimeline.ts'
import './TimelineSection.css'

type TimelineSectionProps = {
  id: string
  title: string
  filters: readonly string[]
  entries: readonly TimelineEntry[]
}

export default function TimelineSection({ id, title, filters, entries }: TimelineSectionProps) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const filteredEntries = filterTimeline(entries, category, query)

  return (
    <section id={id} className="experience-section" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <h2 className="section-label" id={`${id}-title`}>{title}</h2>
      <div className="experience-toolbar">
        <label className="experience-search">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">Search {title.toLowerCase()} by title, organization, or keyword</span>
          <input type="search" placeholder="Search title, organization, or keyword..." value={query} onChange={(event) => setQuery(event.target.value)} aria-controls={`${id}-timeline`} />
        </label>
        <div className="experience-filters" role="group" aria-label={`Filter ${title.toLowerCase()} by category`}>
          {filters.map((filter) => (
            <button key={filter} type="button" data-category={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <h3 className="experience-heading">{category === 'All' ? (id === 'experience' ? 'All Experiences' : id === 'other' ? 'Other Experiences' : `All ${title}`) : `${category}${id === 'projects' ? ' Projects' : ''}`}</h3>
      <p className="sr-only" role="status">{filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} found.</p>
      <ol className="experience-timeline" id={`${id}-timeline`}>
        {filteredEntries.map((entry) => (
          <li className="timeline-entry" key={entry.id} data-category={entry.categories[0]}>
            <div className="timeline-year"><span aria-hidden="true" />{entry.year}</div>
            <article className="experience-card" aria-labelledby={`${entry.id}-title`}>
              <div className="experience-card-meta">
                <div className="timeline-tags">
                  {entry.categories.map((tag) => <span key={tag} className="experience-badge" data-category={tag}>{tag}</span>)}
                </div>
                <span className="experience-dates">{entry.dates}</span>
              </div>
              <h4 id={`${entry.id}-title`}>{entry.title}</h4>
              <p className="experience-organization">{entry.subtitle}</p>
              <ul className="experience-details">
                {entry.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          </li>
        ))}
      </ol>
      {filteredEntries.length === 0 && (
        <div className="experience-empty">
          <p>No {title.toLowerCase()} matches these filters.</p>
          <button type="button" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
