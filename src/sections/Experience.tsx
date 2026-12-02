
import './Experience.css'

const experiences = [
  {
    number: '01',
    company: 'Eaton Power Quality Pvt. Ltd.',
    role: 'Industrial Intern',
    period: '2 Weeks',
    description:
      'Gained industrial exposure to power quality solutions, electrical systems and engineering applications. Observed industrial processes and understood how engineering principles are applied in real-world operations.',
    category: 'POWER & ENGINEERING',
  },
  {
    number: '02',
    company: 'Rane Madras Limited',
    role: 'Manufacturing Intern',
    period: '2 Weeks',
    description:
      'Explored automotive component manufacturing operations, production processes and quality practices. Developed an understanding of manufacturing workflows and industrial engineering environments.',
    category: 'MANUFACTURING',
  },
  {
    number: '03',
    company: 'Kun Hyundai Auto Company Pvt. Ltd.',
    role: 'Automotive Intern',
    period: '2 Weeks',
    description:
      'Gained practical exposure to automotive service operations, vehicle systems and workshop processes. Observed vehicle inspection and maintenance activities in an automotive environment.',
    category: 'AUTOMOTIVE',
  },
]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <p className="experience-eyebrow">02 / EXPERIENCE</p>

        <h2 className="experience-heading">
          Learning through
          <br />
          <span>real-world exposure.</span>
        </h2>

        <p className="experience-description">
          Building my engineering foundation through
          industrial internships and practical exposure
          across different industries.
        </p>

        <div className="experience-timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={item.number}>
              <div className="timeline-number">{item.number}</div>

              <div className="timeline-content">
                <div className="timeline-top">
                  <div>
                    <p className="timeline-category">{item.category}</p>
                    <h3>{item.company}</h3>
                    <h4>{item.role}</h4>
                  </div>

                  <span className="timeline-period">{item.period}</span>
                </div>

                <p className="timeline-text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
