
import './Project.css'

const specifications = [
  { value: '60V', label: 'Lithium-ion Battery' },
  { value: '2000W', label: 'BLDC Motor' },
  { value: '3300 RPM', label: 'Motor Speed' },
  { value: '38Ah', label: 'Battery Capacity' },
]

const projectDetails = [
  {
    number: '01',
    title: 'Mechanical Fabrication',
    description:
      'Custom motor mounting plate, modified shaft and fabricated helical gear arrangement.',
  },
  {
    number: '02',
    title: 'Electrical Integration',
    description:
      '60V lithium-ion battery, BLDC motor, motor controller and electronic accelerator.',
  },
  {
    number: '03',
    title: 'Testing & Validation',
    description:
      'Road testing, braking performance, gear alignment and temperature observation.',
  },
]

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <p className="projects-eyebrow">
          03 / SELECTED PROJECTS
        </p>

        <div className="projects-heading-row">
          <h2 className="projects-heading">
            Ideas into
            <br />
            <span>engineering reality.</span>
          </h2>

          <p className="projects-intro">
            Engineering concepts transformed into practical
            solutions through design, fabrication and testing.
          </p>
        </div>

        <article className="project-card">

          <div className="project-image-wrapper">
            <img
              src="/images/HYBRID%20SCOOTER.jpg"
              alt="Final assembled electric scooter"
              className="project-image"
            />

            <div className="project-image-overlay">
              <span>01 / FEATURED PROJECT</span>
              <span>MECHANICAL ENGINEERING</span>
            </div>

            <div className="project-image-caption">
              <span>PROJECT SHOWCASE</span>
              <span>2025 — 2026</span>
            </div>
          </div>

          <div className="project-content">

            <div className="project-meta">
              <span>ACADEMIC PROJECT</span>
              <span>2025 — 2026</span>
            </div>

            <h3>
              Conversion of Normal Scooter
              <br />
              <span>to Hybrid Electric Scooter</span>
            </h3>

            <p className="project-description">
              A mechanical engineering project focused on
              converting a conventional scooter into an
              electric-powered vehicle. The project involved
              motor integration, battery installation,
              mechanical fabrication and performance testing.
              Petrol-engine integration is considered as
              a future development.
            </p>

            <div className="project-specifications">
              {specifications.map((spec) => (
                <div className="spec-item" key={spec.label}>
                  <h4>{spec.value}</h4>
                  <p>{spec.label}</p>
                </div>
              ))}
            </div>

            <div className="project-details">
              {projectDetails.map((detail) => (
                <div className="project-detail" key={detail.number}>
                  <span className="detail-number">
                    {detail.number}
                  </span>

                  <div>
                    <h4>{detail.title}</h4>
                    <p>{detail.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="project-status">
              <span className="status-dot"></span>
              Electric conversion completed
            </div>

            <p className="project-future">
              FUTURE SCOPE — Petrol engine integration
              and hybrid power management.
            </p>

            <div className="project-tags">
              <span>Electric Vehicles</span>
              <span>Mechanical Design</span>
              <span>BLDC Technology</span>
              <span>Fabrication</span>
              <span>Power Systems</span>
            </div>

          </div>
        </article>

      </div>
    </section>
  )
}

export default Projects
