import { profile, profileBullets } from '../data/resume'
import { Reveal } from '../hooks/useReveal'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <p className="section-label">Profile</p>
          <h2 className="section-title">Architecting platforms that scale</h2>
          <p className="section-lede">{profile.summary}</p>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <ul className="about-bullets">
              {profileBullets.map((b) => (
                <li key={b.slice(0, 40)}>{b}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <div className="stat-rail">
              <div className="stat">
                <div className="stat-value">{profile.years}</div>
                <div className="stat-label">Years in cloud, DevOps & delivery</div>
              </div>
              <div className="stat">
                <div className="stat-value">400+</div>
                <div className="stat-label">Interviews conducted at Cognizant</div>
              </div>
              <div className="stat">
                <div className="stat-value">53K+</div>
                <div className="stat-label">
                  Guinness World Records — generative AI hackathon with Cognizant
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
