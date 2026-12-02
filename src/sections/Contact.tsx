
import { motion, type Variants } from "framer-motion";
import "./Contact.css";

const contactLinks = [
  {
    number: "01",
    label: "EMAIL",
    value: "sivabalan0411@gmail.com",
    href: "mailto:sivabalan0411@gmail.com",
    action: "SEND AN EMAIL",
  },
  {
    number: "02",
    label: "LINKEDIN",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/sivabalan0411/",
    action: "VISIT PROFILE",
  },
  {
    number: "03",
    label: "GITHUB",
    value: "Explore my projects",
    href: "https://github.com/sivabalan0411",
    action: "VIEW PROJECTS",
  },
];

const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

const revealLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

;

const cardContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    x: 35,
    y: 10,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* HEADER */}

        <motion.div
          className="contact-header"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="contact-eyebrow">06 / GET IN TOUCH</p>

          <motion.h2>
            Have a project
            <br />
            or opportunity<span>?</span>
          </motion.h2>

          <p className="contact-intro">
            I'm open to connecting, learning and exploring
            opportunities across engineering, logistics
            and technology.
          </p>
        </motion.div>

        {/* MAIN CONTACT AREA */}

        <div className="contact-main">

          {/* LEFT CONTACT MESSAGE */}

          <motion.div
            className="contact-message"
            variants={revealLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="contact-small-label">
              LET'S START A CONVERSATION
            </span>

            <h3>
              Let's build
              <br />
              something <span>meaningful.</span>
            </h3>

            <p>
              Have an opportunity, an idea or simply want to connect?
              My inbox is always open.
            </p>

            <motion.a
              href="mailto:sivabalan0411@gmail.com"
              className="contact-email-button"
              whileHover={{
                y: -5,
                scale: 1.025,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <span>GET IN TOUCH</span>
              <motion.span
                whileHover={{
                  x: 5,
                  y: -4,
                }}
              >
                ↗
              </motion.span>
            </motion.a>
          </motion.div>

          {/* RIGHT CONTACT CARDS */}

          <motion.div
            className="contact-links"
            variants={cardContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactLinks.map((link) => (
              <motion.a
                className="contact-link-card"
                href={link.href}
                target={link.label === "EMAIL" ? undefined : "_blank"}
                rel={link.label === "EMAIL" ? undefined : "noreferrer"}
                key={link.number}
                variants={cardReveal}
                whileHover={{
                  x: 7,
                  scale: 1.015,
                  transition: {
                    duration: 0.25,
                  },
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >
                <span className="contact-link-number">
                  {link.number}
                </span>

                <span className="contact-link-info">
                  <small>{link.label}</small>
                  <strong>{link.value}</strong>
                  <span>{link.action}</span>
                </span>

                <motion.span
                  className="contact-link-arrow"
                  whileHover={{
                    x: 5,
                    y: -5,
                  }}
                >
                  ↗
                </motion.span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* RESUME BANNER */}

        <motion.div
          className="resume-banner"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span>WANT TO KNOW MORE?</span>
            <h3>Explore my professional journey.</h3>
          </div>

          <motion.a
            href="/resume/Sivabalan_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-download-button"
            whileHover={{
              y: -4,
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >
            VIEW RESUME
            <motion.span
              whileHover={{
                x: 4,
                y: -4,
              }}
            >
              ↗
            </motion.span>
          </motion.a>
        </motion.div>

        {/* FOOTER */}

        <motion.footer
          className="contact-footer"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <span>© 2026 SIVABALAN</span>
          <span>DESIGNED & BUILT WITH PURPOSE.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </motion.footer>

      </div>
    </section>
  );
}

export default Contact;
