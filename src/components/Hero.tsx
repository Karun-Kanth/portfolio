import { mediaItems, mediaUrl, profile } from '../data/resume'
import { scrollToId } from '../hooks/useReveal'

const gwr = mediaItems.find((m) => m.id === 'gwr-certificate')!

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-media">
        <img
          src={mediaUrl(gwr.src)}
          alt="Guinness World Records certificate for Lanka Karun Kanth"
          className="hero-media-img"
          width={1200}
          height={800}
          decoding="async"
        />
        <div className="hero-media-veil" aria-hidden />
      </div>

      <div className="container hero-content">
        <div className="hero-identity">
          <img
            src={mediaUrl(profile.photo)}
            alt={profile.name}
            className="hero-dp"
            width={128}
            height={128}
          />
          <div className="hero-identity-text">
            <button
              type="button"
              className="hero-badge"
              onClick={() => scrollToId('media')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4 5.6 21.2 8 14 2 9.2h7.6L12 2z" />
              </svg>
              {profile.record}
            </button>
            <h1 className="hero-name">
              {profile.name}
              <span>{profile.title}</span>
            </h1>
          </div>
        </div>
        <p className="hero-headline">{profile.headline}</p>
        <div className="hero-actions">
          <a
            href="#media"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('media')
            }}
          >
            View certificate
          </a>
          <a
            href="#pipeline"
            className="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('pipeline')
            }}
          >
            Career pipeline
          </a>
        </div>
      </div>
      <div className="hero-scroll" aria-hidden>
        Scroll
        <span className="line" />
      </div>
    </section>
  )
}
