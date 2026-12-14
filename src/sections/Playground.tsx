
import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  type Variants,
} from 'framer-motion'
import type { MouseEvent } from 'react'
import './Playground.css'


const experiments = [
  {
    number: '01',
    title: 'Mechanical Thinking',
    category: 'ENGINEERING',
    description:
      'Exploring mechanical systems, engineering principles and practical design solutions.',
    symbol: '⚙',
    theme: 'mechanical',
  },
  {
    number: '02',
    title: 'CAD Design Exploration',
    category: 'CAD DESIGN',
    description:
      'Exploring 3D modelling, component design, assemblies and engineering drawings.',
    symbol: '◇',
    theme: 'cad',
  },
  {
    number: '03',
    title: 'Engineering Innovation',
    category: 'INNOVATION',
    description:
      'Turning engineering concepts into practical solutions through design, fabrication and experimentation.',
    symbol: '⌘',
    theme: 'innovation',
  },
]

const modes = {
  mechanical: {
    label: 'MECHANICAL MODE',
    title: 'Engineering in motion.',
    description:
      'Exploring mechanical systems, component functions and practical engineering concepts.',
    value: '01',
  },
  cad: {
    label: 'CAD DESIGN MODE',
    title: 'Designing with precision.',
    description:
      'Exploring 3D modelling, part design, assemblies and engineering drawings using CAD tools.',
    value: '02',
  },
  innovation: {
    label: 'INNOVATION MODE',
    title: 'Ideas into reality.',
    description:
      'Experimenting with mechanical concepts, fabrication techniques and innovative engineering solutions.',
    value: '03',
  },
}

type Mode = keyof typeof modes

// PREMIUM SCROLL REVEAL
const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// STAGGERED CARD REVEAL
const cardContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
}

// EXPERIMENT CARD ANIMATION
const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.96,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Playground() {
  const [activeMode, setActiveMode] = useState<Mode>('mechanical')

  const currentMode = modes[activeMode]

  // SMOOTH CURSOR INTERACTION
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const coreX = useSpring(rawX, {
    stiffness: 100,
    damping: 18,
  })

  const coreY = useSpring(rawY, {
    stiffness: 100,
    damping: 18,
  })

  const handleCoreMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()

    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    rawX.set(x * 16)
    rawY.set(y * 16)
  }

  const handleCoreMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <section className="playground-section" id="playground">
      <div className="playground-container">

        {/* SECTION INTRO */}

        <motion.div
          className="playground-header"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="playground-eyebrow">
            05 / EXPERIMENTAL SPACE
          </p>

          <div className="playground-heading-row">
            <h2>
              The playground<span>.</span>
            </h2>

            <p>
              A space to explore mechanical concepts, experiment
              with design ideas and discover new possibilities
              through engineering and innovation.
            </p>
          </div>
        </motion.div>

        {/* INTERACTIVE NEURAL LAB */}

        <motion.div
          className="neural-lab"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="lab-topline">
            <span>INTERACTIVE SYSTEM / 001</span>

            <span className="system-status">
              <i />
              SYSTEM ACTIVE
            </span>
          </div>

          <div className="lab-content">

            {/* NEURAL CORE VISUAL */}

            <div
              className="neural-visual"
              onMouseMove={handleCoreMouseMove}
              onMouseLeave={handleCoreMouseLeave}
            >
              <div className="neural-grid-glow" />

              <motion.div
                className={`neural-core core-${activeMode}`}
                style={{
                  x: coreX,
                  y: coreY,
                }}
                animate={{
                  scale: [1, 1.025, 1],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="core-ring ring-one" />
                <div className="core-ring ring-two" />
                <div className="core-ring ring-three" />
                <div className="core-ring ring-four" />

                <div className="core-center">
                  <span>SB</span>
                </div>

                <div className="core-particle particle-one" />
                <div className="core-particle particle-two" />
                <div className="core-particle particle-three" />
                <div className="core-particle particle-four" />
              </motion.div>

              <span className="core-caption">
                NEURAL CORE / {currentMode.value}
              </span>
            </div>

            {/* MODE INFORMATION */}

            <div className="lab-information">
              <span className="mode-label">
                {currentMode.label}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode}
                  initial={{
                    opacity: 0,
                    y: 22,
                    filter: 'blur(6px)',
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                    filter: 'blur(4px)',
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <h3>{currentMode.title}</h3>
                  <p>{currentMode.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mode-selector">
                <motion.button
                  className={activeMode === 'mechanical' ? 'active' : ''}
                  aria-pressed={activeMode === 'mechanical'}
                  onClick={() => setActiveMode('mechanical')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>01</span>
                  Mechanical
                </motion.button>

                <motion.button
                  className={activeMode === 'cad' ? 'active' : ''}
                  aria-pressed={activeMode === 'cad'}
                  onClick={() => setActiveMode('cad')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>02</span>
                  CAD Design
                </motion.button>

                <motion.button
                  className={activeMode === 'innovation' ? 'active' : ''}
                  aria-pressed={activeMode === 'innovation'}
                  onClick={() => setActiveMode('innovation')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>03</span>
                  Innovation
                </motion.button>
              </div>
            </div>
          </div>

          <div className="lab-footer">
            <span>DESIGNED TO EXPLORE</span>
            <span>IDEAS → EXPERIMENTS → POSSIBILITIES</span>
          </div>
        </motion.div>

        {/* EXPERIMENT CARDS HEADING */}

        <motion.div
          className="experiments-heading"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span>⌁</span>
          AREAS OF EXPLORATION
        </motion.div>

        {/* EXPERIMENT CARDS */}

        <motion.div
          className="experiments-grid"
          variants={cardContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experiments.map((item) => (
            <motion.article
              className={`experiment-card experiment-${item.theme}`}
              key={item.number}
              variants={cardReveal}
              whileHover={{
                y: -8,
                scale: 1.015,
                transition: {
                  duration: 0.3,
                  ease: 'easeOut',
                },
              }}
            >
              <div className="experiment-top">
                <span>
                  {item.number} / {item.category}
                </span>

                <motion.span
                  className="experiment-symbol"
                  whileHover={{
                    rotate: 15,
                    scale: 1.2,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: 'easeOut',
                  }}
                >
                  {item.symbol}
                </motion.span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="experiment-bottom">
                <span>CONTINUOUS EXPLORATION</span>
                <span>↗</span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CLOSING NOTE */}

        <motion.p
          className="playground-note"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          CURIOUS BY NATURE. ALWAYS BUILDING SOMETHING.
        </motion.p>

      </div>
    </section>
  )
}

export default Playground
