
import { motion, type Variants } from 'framer-motion'
import './Skills.css'

const skillGroups = [
  {
    number: '01',
    title: 'Mechanical Engineering',
    description: 'Core engineering knowledge and CAD design capabilities.',
    badge: 'PRIMARY STRENGTH',
    skills: [
      { name: 'SolidWorks', level: 'Proficient', bars: 4, type: 'proficient' },
      { name: 'AutoCAD', detail: '2D Drafting', level: 'Intermediate', bars: 3, type: 'intermediate' },
      { name: 'ANSYS', level: 'Basic · Lab Exposure', bars: 1, type: 'basic' },
      { name: 'MATLAB', level: 'Basic · Lab Exposure', bars: 1, type: 'basic' },
    ],
  },
  {
    number: '02',
    title: 'Programming & Technology',
    description: 'Academic programming exposure and developing web skills.',
    badge: 'FOUNDATIONAL KNOWLEDGE',
    skills: [
      { name: 'C / C++', level: 'Basic · Academic', bars: 1, type: 'basic' },
      { name: 'HTML', level: 'Learning', bars: 1, type: 'learning' },
      { name: 'CSS', level: 'Learning', bars: 1, type: 'learning' },
      { name: 'JavaScript', level: 'Learning', bars: 1, type: 'learning' },
      { name: 'React', level: 'Learning', bars: 1, type: 'learning' },
    ],
  },
]

const professionalSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Communication',
  'Team Collaboration',
  'Adaptability',
]

const proficiencyLevels = [
  { label: 'Proficient', type: 'proficient' },
  { label: 'Intermediate', type: 'intermediate' },
  { label: 'Basic / Lab Exposure', type: 'basic' },
  { label: 'Learning', type: 'learning' },
]

// SMOOTH REVEAL ANIMATION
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// STAGGER ANIMATION
const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
}

// SKILL BAR ANIMATION
const barReveal: Variants = {
  hidden: {
    scaleX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* SECTION EYEBROW */}
        <motion.p
          className="skills-eyebrow"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          04 / MY EXPERTISE
        </motion.p>

        {/* SECTION HEADING */}
        <motion.div
          className="skills-heading-row"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="skills-heading">
            Skills &
            <br />
            <span>capabilities.</span>
          </h2>

          <p className="skills-intro">
            A combination of engineering knowledge,
            digital tools and developing technical capabilities.
          </p>
        </motion.div>

        {/* SKILL CARDS */}
        <motion.div
          className="skills-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skillGroups.map((group) => (
            <motion.article
              className="skill-card"
              key={group.number}
              variants={revealUp}
              whileHover={{
                y: -7,
                transition: { duration: 0.3, ease: 'easeOut' },
              }}
            >

              <div className="skill-card-top">
                <span>{group.number}</span>
                <span className="skill-dot" />
              </div>

              <div className="skill-card-heading">
                <div>
                  <h3>{group.title}</h3>
                  <p className="skill-description">
                    {group.description}
                  </p>
                </div>

                <span className="skill-group-badge">
                  {group.badge}
                </span>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <div
                    className={`skill-item ${skill.type}`}
                    key={skill.name}
                  >
                    <strong>{skill.name}</strong>

                    {skill.detail && (
                      <small className="skill-detail">
                        {skill.detail}
                      </small>
                    )}

                    <motion.div
                      className="skill-meter"
                      aria-label={`${skill.level} level`}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.8 }}
                    >
                      {[1, 2, 3, 4].map((bar) => (
                        <motion.span
                          key={bar}
                          className={bar <= skill.bars ? 'active' : ''}
                          variants={barReveal}
                          transition={{
                            duration: 0.6,
                            delay: bar * 0.1,
                          }}
                          style={{ transformOrigin: 'left' }}
                        />
                      ))}
                    </motion.div>

                    <span className="skill-level">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>

            </motion.article>
          ))}

          {/* PROFESSIONAL SKILLS */}
          <motion.article
            className="skill-card professional-card"
            variants={revealUp}
            whileHover={{
              y: -7,
              transition: { duration: 0.3, ease: 'easeOut' },
            }}
          >
            <div className="skill-card-top">
              <span>03</span>
              <span className="skill-dot" />
            </div>

            <h3>Professional Skills</h3>

            <p className="skill-description">
              Personal capabilities that support effective teamwork and execution.
            </p>

            <div className="professional-tags">
              {professionalSkills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{
                    y: -4,
                    scale: 1.04,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.article>
        </motion.div>

        {/* PROFICIENCY LEVEL */}
        <motion.div
          className="skills-legend"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.span
            className="legend-title"
            variants={revealUp}
          >
            PROFICIENCY LEVEL
          </motion.span>

          {proficiencyLevels.map((item) => (
            <motion.span
              className={`legend-item ${item.type}`}
              key={item.label}
              variants={revealUp}
              whileHover={{
                y: -5,
                scale: 1.05,
              }}
              transition={{ duration: 0.2 }}
            >
              {item.label}
            </motion.span>
          ))}
        </motion.div>

        {/* CLOSING TEXT */}
        <motion.p
          className="skills-note"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          ALWAYS LEARNING. ALWAYS IMPROVING.
        </motion.p>

      </div>
    </section>
  )
}

export default Skills
