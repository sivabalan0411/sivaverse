
import { motion, type Variants } from 'framer-motion'
import './About.css'

const focusAreas = [
  {
    number: '01',
    title: 'SolidWorks',
    description: '3D modelling and product design',
    icon: '⚙',
  },
  {
    number: '02',
    title: 'Mechanical Design',
    description: 'Design concepts and engineering drawings',
    icon: '◇',
  },
  {
    number: '03',
    title: 'Manufacturing & Assembly',
    description: 'From design to practical implementation',
    icon: '▦',
  },
]

const stats = [
  { number: '01', label: 'Engineering Degree' },
  { number: '03', label: 'Industrial Internships' },
  { number: '01', label: 'EV Conversion Project' },
  { number: '02', label: 'CAD Software Tools' },
]

const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
}

const revealLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -45,
    filter: 'blur(5px)',
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      ease: 'easeOut',
    },
  },
}

const revealRight: Variants = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
}

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
}

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* MAIN ABOUT GRID */}
        <div className="about-main-grid">

          {/* LEFT VISUAL */}
          <motion.div
            className="about-visual"
            variants={revealLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.4 }}
          >
            <div className="visual-grid"></div>

            <div className="visual-corner visual-corner-one"></div>
            <div className="visual-corner visual-corner-two"></div>

            <div className="blueprint-label">
              <span>MECHANICAL DESIGN</span>
              <span>FIG. 001</span>
            </div>

            {/* ENGINEERING VISUAL */}
            <motion.div
              className="gear-illustration"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="gear-ring gear-ring-one"></div>
              <div className="gear-ring gear-ring-two"></div>
              <div className="gear-center"></div>
              <div className="gear-cross"></div>
              <div className="gear-caption">MECHANICAL SYSTEMS</div>
            </motion.div>

            <div className="visual-divider"></div>

            {/* TECHNICAL DESIGN VISUAL */}
            <motion.div
              className="logistics-visual"
              animate={{ y: [0, 4, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="gear-ring gear-ring-one"></div>
              <div className="gear-ring gear-ring-two"></div>
              <div className="gear-center"></div>
              <div className="gear-cross"></div>
              <div className="gear-caption">DESIGN & ENGINEERING</div>
            </motion.div>

            <div className="visual-footer">
              <span>DESIGN</span>
              <span>×</span>
              <span>INNOVATION</span>
            </div>
          </motion.div>

          {/* CENTRE INTRODUCTION */}
          <div className="about-story">

            <motion.p
              className="about-eyebrow"
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              01 / ABOUT ME
            </motion.p>

            <motion.h2
              className="about-heading"
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Engineering mindset.
              <br />
              <span>Designing the future.</span>
            </motion.h2>

            <motion.div
              className="about-intro"
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="about-label">
                <span></span>
                A LITTLE ABOUT ME
              </span>

              <p className="about-lead">
                I'm Sivabalan, a Mechanical Engineering graduate
                with a strong interest in mechanical design,
                product development and engineering innovation.
              </p>

              <p className="about-description">
                My engineering journey has helped me develop
                an understanding of 3D modelling, 2D drafting,
                mechanical components and manufacturing processes.
              </p>

              <p className="about-description">
                I enjoy transforming engineering concepts into
                practical and manufacturable solutions. My goal
                is to strengthen my design capabilities, learn
                industry standards and contribute to innovative
                engineering projects.
              </p>
            </motion.div>
          </div>

          {/* RIGHT FOCUS CARDS */}
          <motion.div
            className="about-details"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {focusAreas.map((item) => (
              <motion.div
                className="about-detail"
                key={item.number}
                variants={cardReveal}
                whileHover={{
                  x: -6,
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="about-detail-number">
                  {item.number}
                </span>

                <span className="about-detail-icon">
                  {item.icon}
                </span>

                <div className="about-detail-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <motion.span
                  className="about-detail-arrow"
                  whileHover={{ x: 4, y: -4 }}
                >
                  ↗
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM INFORMATION */}
        <div className="about-bottom-grid">

          {/* CAREER STATS */}
          <motion.div
            className="about-stats"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="about-stats-heading"
              variants={revealUp}
            >
              <span>AT A GLANCE</span>
              <div></div>
            </motion.div>

            <div className="stats-grid">
              {stats.map((stat) => (
                <motion.div
                  className="stat-item"
                  key={stat.number + stat.label}
                  variants={cardReveal}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.25 },
                  }}
                >
                  <strong>{stat.number}</strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* EDUCATION CARD */}
          <motion.div
            className="about-education"
            variants={revealRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 },
            }}
          >
            <div className="education-top">
              <span>EDUCATION <i>/ 01</i></span>
              <span className="education-status">COMPLETED ✓</span>
            </div>

            <div className="education-main">
              <div className="education-icon">⌂</div>
              <div>
                <h3>Puducherry Technological University</h3>
                <p>B.Tech – Mechanical Engineering</p>
              </div>
            </div>

            <div className="education-bottom">
              <div>
                <span className="education-label">DURATION</span>
                <strong>2022 – 2026</strong>
              </div>

              <div className="education-cgpa">
                <span className="education-label">FINAL CGPA</span>
                <strong>7.40 <small>/ 10</small></strong>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default About
