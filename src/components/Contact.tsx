import { education, personal, profile } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <p className="section-label">Connect</p>
          <h2 className="section-title">Let&apos;s build the next platform</h2>
          <p className="section-lede">
            Open to Cloud & DevOps Architect / Platform Engineering leadership roles —
            preferred location: {profile.location}.
          </p>
        </Reveal>

        <div className="contact-block">
          <Reveal>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <span className="label">Email</span>
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <span className="label">Phone</span>
                {profile.phone}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="label">LinkedIn</span>
                linkedin.com/in/{profile.linkedinHandle}
              </a>
              <span>
                <span className="label">Location</span>
                {profile.location}
              </span>
            </div>
          </Reveal>

          <Reveal>
            <div className="contact-aside">
              <strong>Also on the record</strong>
              Languages: {personal.languages.join(' · ')}
              <div className="edu-list">
                {education.map((e) => (
                  <div className="edu-item" key={e.year + e.title}>
                    <span className="year">{e.year}</span>
                    {e.title} — {e.place}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
