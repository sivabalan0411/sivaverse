
import { useState } from 'react'
import './Playground.css'

const labs = [
  {
    id: 'engineering',
    number: '01',
    title: 'Engineering Lab',
    subtitle: 'Mechanical thinking in action.',
    description:
      'Exploring mechanical systems, design concepts and engineering solutions through practical learning.',
    tags: ['Mechanical Design', 'SolidWorks', 'CAD Concepts'],
  },
  {
    id: 'logistics',
    number: '02',
    title: 'Logistics Lab',
    subtitle: 'Understanding how the world moves.',
    description:
      'Exploring logistics operations, freight forwarding, inventory management and connected supply chains.',
    tags: ['Freight Forwarding', 'Supply Chain', 'Inventory'],
  },
  {
    id: 'technology',
    number: '03',
    title: 'Technology Lab',
    subtitle: 'Building ideas through technology.',
    description:
      'Learning and experimenting with modern web technologies to create interactive digital experiences.',
    tags: ['React', 'JavaScript', 'HTML & CSS'],
  },
]

function Playground() {
  const [activeLab, setActiveLab] = useState('engineering')

  const selectedLab = labs.find((lab) => lab.id === activeLab)!

  return (
    <section className="playground-section" id="playground">
      <div className="playground-container">
        <div className="playground-heading">
          <p className="section-eyebrow">06 / EXPERIMENT & EXPLORE</p>
          <h2>
            The <span>Playground.</span>
          </h2>
          <p>
            A space where engineering, logistics and technology come
            together through curiosity and experimentation.
          </p>
        </div>

        <div className="playground-lab">
          <div className="lab-sidebar">
            <p className="lab-label">SELECT A LAB</p>

            {labs.map((lab) => (
              <button
                key={lab.id}
                className={`lab-option ${
                  activeLab === lab.id ? 'active' : ''
                }`}
                onClick={() => setActiveLab(lab.id)}
              >
                <span>{lab.number}</span>
                {lab.title}
                <span className="lab-arrow">↗</span>
              </button>
            ))}
          </div>

          <div className="lab-display">
            <div className="lab-display-top">
              <span>INTERACTIVE ENVIRONMENT</span>
              <span className="live-indicator">● LIVE</span>
            </div>

            <div className="lab-content" key={selectedLab.id}>
              <p className="lab-number">{selectedLab.number}</p>
              <h3>{selectedLab.title}</h3>
              <h4>{selectedLab.subtitle}</h4>
              <p className="lab-description">
                {selectedLab.description}
              </p>

              <div className="lab-tags">
                {selectedLab.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="lab-display-footer">
              <span>SIVAVERSE / EXPERIMENTAL SPACE</span>
              <span>SELECTED: {selectedLab.number}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Playground
