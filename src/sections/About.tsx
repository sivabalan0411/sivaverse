
import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <p className="about-eyebrow">01 / ABOUT ME</p>

        <h2 className="about-heading">
          Engineering mindset.
          <br />
          <span>Logistics vision.</span>
        </h2>

        <div className="about-content">
          <div className="about-intro">
            <p>
              I'm Sivabalan, a Mechanical Engineering graduate
              with a growing passion for Logistics and Supply Chain
              Management.
            </p>

            <p>
              I enjoy understanding how things work — from
              engineering systems and manufacturing processes
              to logistics operations and intelligent supply chains.
            </p>
          </div>

          <div className="about-details">
            <div className="about-detail">
              <span>01</span>
              <div>
                <h3>Mechanical Engineering</h3>
                <p>My technical foundation</p>
              </div>
            </div>

            <div className="about-detail">
              <span>02</span>
              <div>
                <h3>Logistics & Supply Chain</h3>
                <p>My professional direction</p>
              </div>
            </div>

            <div className="about-detail">
              <span>03</span>
              <div>
                <h3>Technology & Innovation</h3>
                <p>My curiosity for the future</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-bottom">
          <span>PUDUCHERRY TECHNOLOGICAL UNIVERSITY</span>
          <span>B.TECH · MECHANICAL ENGINEERING · 2026</span>
        </div>

      </div>
    </section>
  )
}

export default About
