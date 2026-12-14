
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

// PREMIUM REVEAL ANIMATION
const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// LEFT SLIDE ANIMATION
const revealLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -50,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// CONTACT CARD STAGGER
const cardContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

// CONTACT CARD REVEAL
const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    x: 40,
    y: 15,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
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
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="contact-eyebrow">06 / GET IN TOUCH</p>

          <h2>
            Have a project
            <br />
            or opportunity<span>?</span>
          </h2>

          <p className="contact-intro">
            I'm open to connecting, learning and exploring
            opportunities across mechanical engineering,
            design and technology.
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
                transition: { duration: 0.3 },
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
                transition={{ duration: 0.25 }}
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
                    duration: 0.3,
                    ease: "easeOut",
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
                  transition={{ duration: 0.25 }}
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
              transition: { duration: 0.3 },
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
              transition={{ duration: 0.25 }}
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
            y: 25,
            filter: "blur(5px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.85,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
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
