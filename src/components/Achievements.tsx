import { achievements, mediaItems, mediaUrl, profile } from '../data/resume'
import { Reveal, scrollToId } from '../hooks/useReveal'

const gwr = mediaItems.find((m) => m.id === 'gwr-certificate')!

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <Reveal>
          <p className="section-label">Recognition</p>
          <h2 className="section-title">Wins that shaped the path</h2>
          <p className="section-lede">
            From Guinness World Records to RFP wins and GenAI thought leadership.
          </p>
        </Reveal>

        <Reveal>
          <button
            type="button"
            className="achieve-gwr"
            onClick={() => scrollToId('media')}
          >
            <img
              src={mediaUrl(gwr.src)}
              alt="Guinness World Records certificate for Lanka Karun Kanth"
            />
            <div className="achieve-gwr-copy">
              <span className="achieve-gwr-label">Official Attempt · Guinness World Records</span>
              <h3>{achievements[0].title}</h3>
              <p>{achievements[0].detail}</p>
              <span className="achieve-gwr-meta">{profile.recordMeta}</span>
              <span className="project-expand">View in Media →</span>
            </div>
          </button>
        </Reveal>

        <Reveal>
          <div className="achieve-grid" style={{ marginTop: '1rem' }}>
            {achievements
              .filter((a) => !a.highlight)
              .map((a) => (
                <article key={a.title} className="achieve-item">
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </article>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
