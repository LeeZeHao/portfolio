import TimelineSection from '../components/TimelineSection'
import { otherEntries, otherFilters } from './Other.data'

export default function Other() {
  return <TimelineSection id="other" title="Other" filters={otherFilters} entries={otherEntries} />
}
