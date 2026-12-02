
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
      'Exploring mechanical systems, design concepts and engineering solutions.',
    symbol: '⚙',
  },
  {
    number: '02',
    title: 'Supply Chain Mind',
    category: 'LOGISTICS',
    description:
      'Understanding how products, information and materials move across a supply chain.',
    symbol: '↗',
  },
  {
    number: '03',
    title: 'Digital Exploration',
    category: 'TECHNOLOGY',
    description:
      'Learning web technologies and experimenting with interactive digital experiences.',
    symbol: '⌘',
  },
]

const modes = {
  mechanical: {
    label: 'MECHANICAL MODE',
    title: 'Engineering in motion.',
    description:
      'A foundation in mechanical engineering, CAD design and practical problem solving.',
    value: '01',
  },
  logistics: {
    label: 'LOGISTICS MODE',
    title: 'Connecting the flow.',
    description:
      'Building knowledge of logistics fundamentals, freight forwarding and supply chain operations.',
    value: '02',
  },
  digital: {
    label: 'DIGITAL MODE',
    title: 'Creating with technology.',
    description:
      'Exploring web development, programming fundamentals and creative digital tools.',
    value: '03',
  },
}

type Mode = keyof typeof modes

const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

const cardContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
}

function Playground() {
  const [activeMode, setActiveMode] = useState<Mode>('mechanical')

  const currentMode = modes[activeMode]

  // Smooth cursor interaction for the Neural Core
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
              A space to explore ideas, experiment with concepts
              and discover the intersection of engineering,
              logistics and technology.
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
                }}
                transition={{
                  duration: 5,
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
                    y: 18,
                    filter: 'blur(5px)',
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    filter: 'blur(4px)',
                  }}
                  transition={{
                    duration: 0.35,
                    ease: 'easeOut',
                  }}
                >
                  <h3>{currentMode.title}</h3>
                  <p>{currentMode.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mode-selector">
                <button
                  className={activeMode === 'mechanical' ? 'active' : ''}
                  aria-pressed={activeMode === 'mechanical'}
                  onClick={() => setActiveMode('mechanical')}
                >
                  <span>01</span>
                  Mechanical
                </button>

                <button
                  className={activeMode === 'logistics' ? 'active' : ''}
                  aria-pressed={activeMode === 'logistics'}
                  onClick={() => setActiveMode('logistics')}
                >
                  <span>02</span>
                  Logistics
                </button>

                <button
                  className={activeMode === 'digital' ? 'active' : ''}
                  aria-pressed={activeMode === 'digital'}
                  onClick={() => setActiveMode('digital')}
                >
                  <span>03</span>
                  Digital
                </button>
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
          viewport={{ once: true }}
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
              className="experiment-card"
              key={item.number}
              variants={revealUp}
              whileHover={{
                y: -8,
                transition: { duration: 0.25 },
              }}
            >
              <div className="experiment-top">
                <span>
                  {item.number} / {item.category}
                </span>

                <motion.span
                  className="experiment-symbol"
                  whileHover={{
                    rotate: 12,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.25 }}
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
          viewport={{ once: true }}
        >
          CURIOUS BY NATURE. ALWAYS BUILDING SOMETHING.
        </motion.p>

      </div>
    </section>
  )
}

export default Playground
