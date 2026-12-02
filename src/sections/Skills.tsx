
import './Skills.css'

const skillGroups = [
  {
    number: '01',
    title: 'Mechanical Engineering',
    description: 'Engineering tools and technical knowledge.',
    skills: ['AutoCAD', 'SolidWorks', 'ANSYS', 'MATLAB'],
  },
  {
    number: '02',
    title: 'Logistics & Supply Chain',
    description: 'Developing knowledge of logistics operations.',
    skills: [
      'Logistics Fundamentals',
      'Freight Forwarding',
      'Supply Chain Management',
      'Inventory Basics',
    ],
  },
  {
    number: '03',
    title: 'Technology',
    description: 'Web development and programming fundamentals.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'C', 'C++'],
  },
  {
    number: '04',
    title: 'Professional Skills',
    description: 'Skills supporting effective work and collaboration.',
    skills: [
      'Problem Solving',
      'Analytical Thinking',
      'Communication',
      'Adaptability',
    ],
  },
]

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <p className="skills-eyebrow">05 / MY EXPERTISE</p>

        <div className="skills-heading-row">
          <h2 className="skills-heading">
            Skills &
            <br />
            <span>capabilities.</span>
          </h2>

          <p className="skills-intro">
            A combination of engineering knowledge,
            digital tools and developing supply chain expertise.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span>{group.number}</span>
                <span className="skill-dot"></span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-description">{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="skills-note">
          ALWAYS LEARNING. ALWAYS IMPROVING.
        </p>
      </div>
    </section>
  )
}

export default Skills
