import { useEffect, useState } from 'react'
import { aboutSections, contactLinks, education, researchInterests } from './About.data'
import './About.css'

function ContactIcon({ name }: { name: typeof contactLinks[number]['icon'] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'email' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>}
      {name === 'github' && <>
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.1-3.3S17.4 3.4 15 5a11.5 11.5 0 0 0-6 0C6.6 3.4 5.6 3.7 5.6 3.7A4.3 4.3 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6A3 3 0 0 0 9 18.6V22" />
      </>}
      {name === 'linkedin' && <>
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7.5 10v7M7.5 7v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      </>}
      {name === 'pdf' && <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M12 11v7m-3-3 3 3 3-3" />
      </>}
    </svg>
  )
}

function EmailCopyButton({ email }: { email: string }) {
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    if (!copyStatus) return
    const timer = window.setTimeout(() => setCopyStatus(''), 3000)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Copied!')
    } catch {
      setCopyStatus('Unable to copy. Please copy the address manually.')
    }
  }

  return (
    <div className="email-copy">
      <button className="contact-button" type="button" onClick={copyEmail} aria-label={`Copy email address ${email}`}>
        <ContactIcon name="email" />
        <span>{email}</span>
      </button>
      <span className="copy-feedback" role="status">{copyStatus}</span>
    </div>
  )
}

export default function About() {
  return (
    <>
        {aboutSections.map((section) => (
          <section
            className={`page-section ${section.id === 'about' ? 'about-section' : ''}`}
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-title`}
            tabIndex={-1}
          >
            <h2 className="section-label" id={`${section.id}-title`}>
              {section.title}
            </h2>
            <h1>{section.content}</h1>
            <div className="about-subtitles">
              {section.subtitles.map((subtitle) => <p key={subtitle}>{subtitle}</p>)}
            </div>
            {section.id === 'about' && (
              <div className="contact-links" aria-label="Contact and profiles">
                {contactLinks.map((link) => (
                  link.icon === 'email' ? <EmailCopyButton key={link.icon} email={link.label} /> :
                  <a
                    key={link.icon}
                    className="contact-button"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ContactIcon name={link.icon} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
            <div className="section-rule" aria-hidden="true" />
            {section.id === 'about' && (
              <div className="about-details">
                <section className="about-subsection" id="education" aria-labelledby="education-title" tabIndex={-1}>
                  <h3 id="education-title">Education</h3>
                  <div className="education-heading">
                    <h4>{education.institution}</h4>
                    <p className="education-dates">{education.dates}</p>
                  </div>
                  <p className="education-degree">{education.degree}</p>
                  <ul className="education-details">
                    {education.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </section>

                <section className="about-subsection" id="research-interests" aria-labelledby="research-interests-title" tabIndex={-1}>
                  <h3 id="research-interests-title">Research Interests</h3>
                  <ul className="research-interests">
                    {researchInterests.map((interest) => <li key={interest}>{interest}</li>)}
                  </ul>
                </section>
              </div>
            )}
          </section>
        ))}
    </>
  )
}
