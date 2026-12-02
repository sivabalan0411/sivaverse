import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

import NeuralCore from './components/NeuralCore'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Project'
import Skills from './sections/Skills'
import Playground from './sections/Playground'
import Contact from './sections/Contact'

const navigationItems = [
  { label: 'HOME', id: 'home' },
  { label: 'ABOUT', id: 'about' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'PLAYGROUND', id: 'playground' },
  { label: 'CONTACT', id: 'contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [introComplete, setIntroComplete] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  // Allow the Neural Core to form before revealing the text
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroComplete(true)
    }, 3100)

    return () => window.clearTimeout(timer)
  }, [])

  // Navbar scroll and active section detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-35% 0px -55% 0px',
      }
    )

    navigationItems.forEach((item) => {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  // Smooth blur-to-clear entrance animation
  const textReveal = {
    initial: {
      opacity: 0,
      filter: 'blur(12px)',
    },
    animate: {
      opacity: 1,
      filter: 'blur(0px)',
    },
  }

  // Consistent smooth easing
  const revealTransition = (delay: number, duration = 0.9) => ({
    duration,
    delay,
    ease: 'easeOut' as const,
  })

  return (
    <>
      {/* NAVIGATION */}
      <motion.nav
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          ease: 'easeOut',
          delay: 0.3,
        }}
      >
        {/* LOGO */}
        <motion.a
          href="#home"
          className="logo"
          onClick={closeMenu}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          SB<span>.</span>
        </motion.a>

        {/* NAVIGATION LINKS */}
        <motion.div
          className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.5,
              },
            },
          }}
        >
          {navigationItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className={activeSection === item.id ? 'active' : ''}
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.45,
                    ease: 'easeOut',
                  },
                },
              }}
              whileHover={{ y: -2 }}
            >
              {item.label}
            </motion.a>
          ))}
        </motion.div>

        {/* RESUME BUTTON */}
        <motion.a
          href="/resume/Sivabalan_Resume.pdf"
          className="resume-btn"
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          RESUME <span>↗</span>
        </motion.a>

        {/* MOBILE MENU */}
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
      </motion.nav>

      {/* HERO */}
      <main className="hero" id="home">
        {/* REAL-TIME 3D NEURAL CORE */}
        <NeuralCore />

        {introComplete && (
          <>
            {/* SOCIAL LINKS */}
            <aside className="social-links">
              <span className="social-line"></span>

              {/* GITHUB */}
              <motion.a
                href="https://github.com/sivabalan0411"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                {...textReveal}
                transition={revealTransition(0.2, 0.8)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </motion.a>

              {/* LINKEDIN */}
              <motion.a
                href="https://www.linkedin.com/in/sivabalan0411/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                {...textReveal}
                transition={revealTransition(0.35, 0.8)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8 18H5.5v-8H8v8ZM6.75 8.9a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.5 18h-2.4v-4.3c0-1-.02-2.3-1.42-2.3-1.4 0-1.63 1.1-1.63 2.2V18H10.6v-8h2.35v1.1h.04a2.58 2.58 0 0 1 2.3-1.3c2.45 0 3.2 1.6 3.2 3.7V18Z" />
                </svg>
              </motion.a>

              {/* EMAIL */}
              <motion.a
                href="mailto:sivabalan0411@gmail.com"
                aria-label="Email"
                {...textReveal}
                transition={revealTransition(0.5, 0.8)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </motion.a>

              <span className="social-line"></span>
            </aside>

            {/* CENTRAL CONTENT */}
            <section className="hero-content">
              {/* EYEBROW */}
              <motion.p
                className="eyebrow"
                {...textReveal}
                transition={revealTransition(0, 0.9)}
              >
                <span></span>
                ENGINEERING × LOGISTICS × TECHNOLOGY
              </motion.p>

              {/* NAME */}
              <motion.h1
                {...textReveal}
                transition={revealTransition(0.65, 1)}
              >
                SIVABALAN<span>.</span>
              </motion.h1>

              {/* PROFESSIONAL TITLES */}
              <motion.div
                className="hero-titles"
                {...textReveal}
                transition={revealTransition(1.35, 0.9)}
              >
                <h2>Mechanical Engineering Graduate</h2>

                <h2>
                  <span>Logistics & Supply Chain Professional</span>
                </h2>
              </motion.div>
            </section>

            {/* DESCRIPTION + EXPLORE BUTTON */}
            <section className="hero-outside-content">
              <motion.p
                className="hero-description"
                {...textReveal}
                transition={revealTransition(2.2, 0.9)}
              >
                Exploring the intersection of engineering, technology
                and intelligent supply chains. Building ideas into
                meaningful experiences.
              </motion.p>

              <motion.a
                href="#about"
                className="explore-btn"
                {...textReveal}
                transition={revealTransition(2.9, 0.9)}
              >
                EXPLORE MY WORK <span>↗</span>
              </motion.a>
            </section>

            {/* SCROLL INDICATOR */}
            <motion.div
              className="scroll-indicator"
              {...textReveal}
              transition={revealTransition(3.5, 0.9)}
            >
              <span className="scroll-mouse"></span>
              <p>SCROLL TO EXPLORE</p>
            </motion.div>

            {/* VERSION */}
            <motion.div
              className="hero-version"
              {...textReveal}
              transition={revealTransition(3.5, 0.9)}
            >
              SIVAVERSE © 2026
            </motion.div>
          </>
        )}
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