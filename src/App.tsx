
import { useState } from 'react'
import './App.css'

import NeuralCore from './components/NeuralCore'
import SocialRail from './components/layout/SocialRail'

import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Project'
import Skills from './sections/Skills'
import Playground from './sections/Playground'
import Contact from './sections/Contact'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <>
      {/* STICKY NAVIGATION */}

      <nav className="navbar">

        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          SB<span>.</span>
        </a>

        {/* NAVIGATION LINKS */}

        <div className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>

          <a href="#home" onClick={closeMenu}>HOME</a>

          <a href="#about" onClick={closeMenu}>ABOUT</a>

          <a href="#experience" onClick={closeMenu}>EXPERIENCE</a>

          <a href="#projects" onClick={closeMenu}>PROJECTS</a>

          <a href="#skills" onClick={closeMenu}>SKILLS</a>

          <a href="#playground" onClick={closeMenu}>PLAYGROUND</a>

          <a href="#contact" onClick={closeMenu}>CONTACT</a>

        </div>

        {/* RESUME BUTTON */}

        <a
          href="/resume/Sivabalan_Resume.pdf"
          className="resume-btn"
          target="_blank"
          rel="noreferrer"
        >
          RESUME <span>↗</span>
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>

      {/* HERO SECTION */}

      <main className="hero" id="home">

        {/* 3D NEURAL CORE BACKGROUND */}

        <NeuralCore />

        {/* SOCIAL MEDIA RAIL */}

        <SocialRail />

        {/* HERO CONTENT */}

        <section className="hero-content">

          <p className="eyebrow">
            <span></span>
            ENGINEERING × LOGISTICS × TECHNOLOGY
          </p>

          <h1>
            SIVABALAN<span>.</span>
          </h1>

          <h2>
            Mechanical Engineering Graduate
            <br />
            <span>Logistics & Supply Chain Professional</span>
          </h2>

          <p className="hero-description">
            Exploring the intersection of engineering, technology
            and intelligent supply chains. Building ideas into
            meaningful experiences.
          </p>

          <a href="#about" className="explore-btn">
            EXPLORE MY WORK <span>↗</span>
          </a>

        </section>

        {/* SCROLL INDICATOR */}

        <div className="scroll-indicator">

          <span className="scroll-mouse"></span>

          <p>SCROLL TO EXPLORE</p>

        </div>

        {/* HERO FOOTER */}

        <div className="hero-version">
          SIVAVERSE © 2026
        </div>

      </main>

      {/* PORTFOLIO SECTIONS */}

      <About />

      <Experience />

      <Projects />

      <Skills />

      <Playground />

      <Contact />

    </>
  )
}

export default App
