import TimelineSection from '../components/TimelineSection'
import { experienceEntries, experienceFilters } from './Experience.data'

const entries = experienceEntries.map((entry) => ({
  ...entry,
  categories: [entry.category],
  subtitle: entry.organization,
}))

export default function Experience() {
  return <TimelineSection id="experience" title="Experience" filters={experienceFilters} entries={entries} />
}
