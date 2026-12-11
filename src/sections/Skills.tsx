import { skillSubsections } from './Skills.data'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 id="skills-title" className="section-label">Skills</h2>
      {skillSubsections.map((subsection) => (
        <section key={subsection.id} id={subsection.id} className="skills-subsection" aria-labelledby={`${subsection.id}-title`} tabIndex={-1}>
          <h3 id={`${subsection.id}-title`}>{subsection.title}</h3>
          <div className="skills-grid">
            {subsection.groups.map((group) => (
              <div className="skills-card" key={group.title} data-skill-group={group.title}>
                <h4>{group.title}</h4>
                <ul className="skill-list">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}
