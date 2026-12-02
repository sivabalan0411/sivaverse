
import './Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <p className="contact-eyebrow">
          06 / GET IN TOUCH
        </p>

        <h2 className="contact-heading">
          Have a project
          <br />
          <span>in mind?</span>
        </h2>

        <p className="contact-description">
          I'm always open to discussing new opportunities,
          engineering ideas and logistics-related projects.
          Let's connect and create something meaningful.
        </p>

        <a
          href="mailto:sivabalan0411@gmail.com"
          className="contact-btn"
        >
          LET'S TALK <span>↗</span>
        </a>

        <div className="contact-divider"></div>

        <footer className="contact-footer">
          <p>SIVAVERSE © 2026</p>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/sivabalan0411/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>

            <a
              href="https://github.com/sivabalan0411"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>

            <a href="mailto:sivabalan0411@gmail.com">
              EMAIL ↗
            </a>
          </div>

          <p>DESIGNED & BUILT BY SIVABALAN</p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
