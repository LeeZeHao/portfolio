import { useState } from 'react'
import { experienceFilters, filterExperience } from './Experience.data'
import type { ExperienceFilter } from './Experience.data'
import './Experience.css'

export default function Experience() {
  const [category, setCategory] = useState<ExperienceFilter>('All')
  const [query, setQuery] = useState('')
  const entries = filterExperience(category, query)

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title" tabIndex={-1}>
      <h2 className="section-label" id="experience-title">Experience</h2>

      <div className="experience-toolbar">
        <label className="experience-search">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">Search experience by title, organization, author, or keyword</span>
          <input type="search" placeholder="Search title, organization, or keyword..." value={query} onChange={(event) => setQuery(event.target.value)} aria-controls="experience-timeline" />
        </label>
        <div className="experience-filters" role="group" aria-label="Filter experience by category">
          {experienceFilters.map((filter) => (
            <button key={filter} type="button" data-category={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <h3 className="experience-heading">{category === 'All' ? 'All Experience' : category}</h3>
      <p className="sr-only" role="status">{entries.length} {entries.length === 1 ? 'entry' : 'entries'} found.</p>

      <ol className="experience-timeline" id="experience-timeline">
        {entries.map((entry) => (
          <li className="timeline-entry" key={entry.id} data-category={entry.category}>
            <div className="timeline-year"><span aria-hidden="true" />{entry.year}</div>
            <article className="experience-card" aria-labelledby={`${entry.id}-title`}>
              <div className="experience-card-meta">
                <span className="experience-badge">{entry.category}</span>
                <span className="experience-dates">{entry.dates}</span>
              </div>
              <h4 id={`${entry.id}-title`}>{entry.title}</h4>
              <p className="experience-organization">{entry.organization}</p>
              <ul className="experience-details">
                {entry.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      {entries.length === 0 && (
        <div className="experience-empty">
          <p>No experience matches these filters.</p>
          <button type="button" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
