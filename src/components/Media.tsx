import { useEffect, useState } from 'react'
import { mediaItems, mediaUrl, profile, type MediaItem } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function Media() {
  const [lightbox, setLightbox] = useState<MediaItem | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  return (
    <section className="section" id="media">
      <div className="container">
        <Reveal>
          <p className="section-label">Media</p>
          <h2 className="section-title">Certificates & proof points</h2>
          <p className="section-lede">
            Official Guinness World Records recognition from Cognizant’s generative AI
            hackathon — tap to enlarge.
          </p>
        </Reveal>

        <Reveal>
          <div className="media-gallery">
            {mediaItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`media-tile ${item.featured ? 'featured' : ''}`}
                onClick={() => setLightbox(item)}
                aria-label={`Open ${item.title}`}
              >
                <img src={mediaUrl(item.src)} alt={item.title} loading="lazy" />
                <div className="media-tile-meta">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="media-footnote">
            <strong>{profile.record}</strong>
            <br />
            Official Guinness World Records certificate and Official Attempt medal.
          </p>
        </Reveal>
      </div>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <img
            src={mediaUrl(lightbox.src)}
            alt={lightbox.title}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lightbox-caption">{lightbox.caption}</p>
        </div>
      )}
    </section>
  )
}
