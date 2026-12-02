
import { motion } from 'framer-motion'
import './Experience.css'

const internships = [
  {
    number: '01',
    company: 'Eaton Power Quality Pvt. Ltd.',
    category: 'Power & Engineering',
    duration: '2 Weeks',
    role: 'Internship Trainee',
    description:
      "During my internship at Eaton Power Quality Pvt. Ltd., I had the opportunity to observe the company's industrial working environment and understand how its engineering operations are carried out. I gained exposure to power quality-related systems, industrial equipment, and their importance in maintaining reliable operations. This experience helped me connect my academic engineering knowledge with real-world industrial practices.",
    tags: ['Industrial Exposure', 'Power Systems', 'Workplace Practices'],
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
      'During my internship at Rane Madras Limited, I got an opportunity to observe the automotive manufacturing environment and understand how different stages of production are organised. I gained awareness of manufacturing workflows, quality standards, and the importance of precision in automotive component production. This experience gave me a better perspective on the practical application of mechanical engineering concepts.',
    tags: ['Manufacturing Process', 'Quality Awareness', 'Production Workflow'],
    certificateLink:
      'https://drive.google.com/file/d/16ddnXIlZ4iHPFhAeDwtRAX2dWZGcfhOB/view?usp=drive_link',
  },
]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* INTRODUCTION */}
        <motion.div
          className="experience-intro"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
          }}
        >
          <p className="experience-eyebrow">02 / EXPERIENCE</p>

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

          <div className="experience-stats">
            <div>
              <strong>03</strong>
              <span>Internships</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Industry Sectors</span>
            </div>
            <div>
              <strong>06</strong>
              <span>Weeks Exposure</span>
            </div>
          </div>
        </motion.div>

        {/* INTERNSHIP TIMELINE */}
        <div className="experience-timeline">
          {internships.map((item, index) => (
            <motion.article
              className="experience-card"
              key={item.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.16,
                ease: 'easeOut',
              }}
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

                <p className="experience-role">{item.role}</p>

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
        </div>

      </div>
    </section>
  )
}

export default Experience
