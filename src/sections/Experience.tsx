
import { motion, type Variants } from 'framer-motion'
import './Experience.css'

const internships = [
  {
    number: '01',
    company: 'Eaton Power Quality Pvt. Ltd.',
    category: 'Power & Engineering',
    duration: '2 Weeks',
    role: 'Internship Trainee',
    description:
      "During my internship at Eaton Power Quality Pvt. Ltd., I had the opportunity to assist the design team with basic design activities for electrical and industrial products. I gained exposure to product design concepts and examined assembled products to understand component arrangement, fitment and overall product construction. This experience helped me connect mechanical engineering fundamentals with practical product design, manufacturing operations and quality requirements.",
    tags: ['Product Design', 'Design Support', 'Manufacturing and Assembly'],
    certificateLink:
      'https://drive.google.com/file/d/1M08_esg7qNE1-QCdNnXfvyIXvynj25EV/view?usp=drive_link',
  },
  {
    number: '02',
    company: 'Kun Hyundai Auto Company Pvt. Ltd.',
    category: 'Automotive Industry',
    duration: '2 Weeks',
    role: 'Internship Trainee',
    description:
      'During my internship at Kun Hyundai Auto Company Pvt. Ltd., I had the opportunity to observe the day-to-day activities of an automotive organisation. I gained an understanding of how different operations and departments work together. This experience helped me recognise the importance of technical knowledge, teamwork, customer handling, and coordination in the automotive industry.',
    tags: ['Automotive Operations', 'Customer Service', 'Team Coordination'],
    certificateLink:
      'https://drive.google.com/file/d/1hs_OWhHF35ccgZUtIkjK9rqn1-hZGjpl/view?usp=drive_link',
  },
  {
    number: '03',
    company: 'Rane Madras Limited',
    category: 'Automotive Manufacturing',
    duration: '2 Weeks',
    role: 'Internship Trainee',
    description:
      'During my internship at Rane Madras Pvt. Ltd., I had the opportunity to support design-related activities involving automotive steering and suspension components. I gained exposure to component design concepts and analysed manufacturing processes from a design and manufacturability perspective. This experience helped me understand how component functionality influences design features and production methods in the automotive industry.',
    tags: ['Automotive Design', 'Steering and Suspension', 'Design Support'],
    certificateLink:
      'https://drive.google.com/file/d/16ddnXIlZ4iHPFhAeDwtRAX2dWZGcfhOB/view?usp=drive_link',
  },
]

// INTRO REVEAL
const introReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// STATISTICS STAGGER
const statsContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const statsReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// INTERNSHIP CARD STAGGER
const timelineContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.1,
    },
  },
}

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.97,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* INTRODUCTION */}
        <motion.div
          className="experience-intro"
          variants={introReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="experience-eyebrow">
            02 / EXPERIENCE
          </p>

          <h2>
            Learning through
            <br />
            <span>real-world exposure.</span>
          </h2>

          <p className="experience-description">
            Building my engineering foundation through short-term
            internships and practical exposure across different
            industries. Each experience gave me an opportunity to
            observe professional environments and understand how
            different organisations operate.
          </p>

          {/* STATISTICS */}
          <motion.div
            className="experience-stats"
            variants={statsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={statsReveal}>
              <strong>03</strong>
              <span>Internships</span>
            </motion.div>

            <motion.div variants={statsReveal}>
              <strong>03</strong>
              <span>Industry Sectors</span>
            </motion.div>

            <motion.div variants={statsReveal}>
              <strong>06</strong>
              <span>Weeks Exposure</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* INTERNSHIP TIMELINE */}
        <motion.div
          className="experience-timeline"
          variants={timelineContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {internships.map((item) => (
            <motion.article
              className="experience-card"
              key={item.number}
              variants={cardReveal}
            >
              <div className="timeline-marker">
                {item.number}
              </div>

              <div className="experience-card-content">

                <div className="experience-card-top">
                  <span className="experience-category">
                    {item.category}
                  </span>

                  <span className="experience-duration">
                    {item.duration}
                  </span>
                </div>

                <h3>{item.company}</h3>

                <p className="experience-role">
                  {item.role}
                </p>

                <p className="experience-card-description">
                  {item.description}
                </p>

                <div className="experience-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {item.certificateLink && (
                  <a
                    className="certificate-link"
                    href={item.certificateLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VIEW CERTIFICATE <span>↗</span>
                  </a>
                )}

              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Experience
