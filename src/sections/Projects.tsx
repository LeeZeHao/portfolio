import TimelineSection from '../components/TimelineSection'
import { projectEntries, projectFilters } from './Projects.data'

export default function Projects() {
  return <TimelineSection id="projects" title="Projects" filters={projectFilters} entries={projectEntries} />
}
