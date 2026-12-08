import { useCallback, useState } from 'react'
import { profile } from './data/resume'
import About from './components/About'
import Achievements from './components/Achievements'
import BootScreen from './components/BootScreen'
import BuildTogether from './components/BuildTogether'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Media from './components/Media'
import MeshCanvas from './components/MeshCanvas'
import Nav from './components/Nav'
import Pipeline from './components/Pipeline'
import Projects from './components/Projects'
import AILab from './components/AILab'
import Skills from './components/Skills'
import Terminal from './components/Terminal'

export default function App() {
  const [booted, setBooted] = useState(false)
  const onDone = useCallback(() => setBooted(true), [])

  return (
    <>
      <BootScreen onDone={onDone} />
      <div className="atmosphere" aria-hidden />
      <MeshCanvas />
      <Nav />
      <main style={{ opacity: booted ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        <Hero />
        <About />
        <Pipeline />
        <Skills />
        <AILab />
        <Media />
        <Projects />
        <BuildTogether />
        <Achievements />
        <Contact />
      </main>
      <footer className="footer container">
        <div className="footer-meta">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="mono">control-plane · status: online</span>
        </div>
        <iframe
          src="https://karundata.com/badge?site=myportfolio-ixjt"
          title="KarunData"
          width={280}
          height={96}
          className="karundata-badge"
          loading="lazy"
        />
      </footer>
      {booted && <Terminal />}
    </>
  )
}
