
import { motion, type Variants } from "framer-motion";
import "./Project.css";

// PREMIUM SCROLL REVEAL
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// STAGGER ANIMATION
const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

// FEATURED PROJECT ANIMATION
const featuredReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.98,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ElectricScooterVisual() {
  return (
    <div className="scooter-visual">
      <div className="visual-grid" />
      <div className="visual-glow" />
      <div className="visual-label top-left">ELECTRIC MOBILITY / 001</div>
      <div className="visual-label top-right">ENGINEERING CONCEPT</div>

      <svg className="scooter-art" viewBox="0 0 760 480" role="img" aria-label="Custom electric scooter engineering illustration">
        <defs>
          <linearGradient id="bodyPaint" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8d9a0" />
            <stop offset="45%" stopColor="#b88b4b" />
            <stop offset="100%" stopColor="#55402a" />
          </linearGradient>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6f1e8" />
            <stop offset="50%" stopColor="#73777b" />
            <stop offset="100%" stopColor="#25282b" />
          </linearGradient>
          <filter id="amberGlow">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="380" cy="400" rx="290" ry="18" fill="#000" opacity=".55" />

        <g>
          <circle cx="210" cy="355" r="77" fill="#080909" stroke="#a7a7a0" strokeWidth="5" />
          <circle cx="210" cy="355" r="57" fill="#16191a" stroke="#ffb347" strokeWidth="2" />
          <circle cx="210" cy="355" r="13" fill="#c9c4b8" />
          <circle cx="550" cy="355" r="77" fill="#080909" stroke="#a7a7a0" strokeWidth="5" />
          <circle cx="550" cy="355" r="57" fill="#16191a" stroke="#ffb347" strokeWidth="2" />
          <circle cx="550" cy="355" r="13" fill="#c9c4b8" />
        </g>

        <g stroke="#777a78" strokeWidth="3" opacity=".8">
          <path d="M210 300V410 M155 355H265 M171 316L249 394 M249 316L171 394" />
          <path d="M550 300V410 M495 355H605 M511 316L589 394 M589 316L511 394" />
        </g>

        <path d="M137 350 Q145 246 245 257 Q290 265 304 316" fill="none" stroke="#b4b4ac" strokeWidth="12" strokeLinecap="round" />
        <path d="M200 290 Q235 244 285 232 L390 230 Q425 232 449 265 L515 318 Q528 331 515 342 L287 342 Q260 341 245 324 L204 319 Z" fill="url(#bodyPaint)" stroke="#f4d4a1" strokeWidth="3" />
        <path d="M390 232 Q405 170 399 115 Q397 91 421 82 L465 94 Q478 105 465 129 L440 267" fill="url(#bodyPaint)" stroke="#f1d4a5" strokeWidth="3" />
        <path d="M405 91 L395 63 L363 56 M405 91 L438 58 L478 52" fill="none" stroke="url(#metal)" strokeWidth="9" strokeLinecap="round" />
        <path d="M352 55 L374 55 M469 52 L493 52" stroke="#ffb347" strokeWidth="10" strokeLinecap="round" />
        <path d="M405 111 Q431 99 454 112 L445 139 Q423 145 405 130Z" fill="#fff0ce" stroke="#ffb347" strokeWidth="3" filter="url(#amberGlow)" />
        <path d="M247 230 Q263 198 326 197 L441 211 Q461 215 467 236 L459 247 L276 244 Q248 243 247 230Z" fill="#171819" stroke="#6d6252" strokeWidth="4" />
        <path d="M273 224 Q340 215 436 230" fill="none" stroke="#d49a49" strokeWidth="2" strokeDasharray="5 7" />
        <rect x="300" y="278" width="110" height="55" rx="7" fill="#17191a" stroke="#ffb347" strokeWidth="2" />
        <rect x="311" y="288" width="88" height="34" rx="4" fill="#24282a" stroke="#8e6838" />
        <text x="355" y="309" fill="#ffbd58" fontSize="12" textAnchor="middle" fontWeight="bold">60V BATTERY</text>
        <circle cx="468" cy="326" r="29" fill="#25292b" stroke="#ffb347" strokeWidth="3" />
        <circle cx="468" cy="326" r="17" fill="#666d70" />
        <circle cx="468" cy="326" r="7" fill="#ffb347" />
        <text x="468" y="373" fill="#e7bd7d" fontSize="11" textAnchor="middle">BLDC MOTOR</text>
        <path d="M285 337 L330 370 L470 348 L515 310" fill="none" stroke="url(#metal)" strokeWidth="9" strokeLinecap="round" />
        <path d="M520 270 L545 342" stroke="#d5d0c6" strokeWidth="8" strokeLinecap="round" />
        <path d="M510 279 L534 333" stroke="#ffb347" strokeWidth="2" />
        <path d="M325 278 L280 185 L170 185" fill="none" stroke="#ffb347" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="325" cy="278" r="4" fill="#ffb347" />
        <text x="170" y="174" fill="#ffbd58" fontSize="12">BATTERY SYSTEM</text>
        <path d="M468 326 L530 235 L620 235" fill="none" stroke="#ffb347" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="468" cy="326" r="4" fill="#ffb347" />
        <text x="620" y="224" fill="#ffbd58" fontSize="12" textAnchor="end">MOTOR ASSEMBLY</text>
      </svg>

      <div className="visual-specs">
        <span>60V SYSTEM</span>
        <span>2000W BLDC</span>
        <span>HYBRID CONCEPT</span>
      </div>

      <div className="visual-bottom-label">
        <span>ENGINEERED FOR TOMORROW</span>
        <span>SB. / 2026</span>
      </div>
    </div>
  );
}

function GalleryArtwork({ type }: { type: string }) {
  return (
    <svg className={`gallery-svg gallery-svg-${type}`} viewBox="0 0 300 170" role="img" aria-label={`${type} engineering illustration`}>
      <defs>
        <linearGradient id={`gold-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe0a1" />
          <stop offset="100%" stopColor="#a96b24" />
        </linearGradient>
        <linearGradient id={`steel-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e4e1d9" />
          <stop offset="50%" stopColor="#777d80" />
          <stop offset="100%" stopColor="#303638" />
        </linearGradient>
      </defs>

      {type === "scooter" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="70" cy="119" r="31" fill="#101214" stroke="#c4bcae" strokeWidth="5" />
          <circle cx="70" cy="119" r="21" fill="none" stroke="#d99a42" strokeWidth="2" />
          <circle cx="230" cy="119" r="31" fill="#101214" stroke="#c4bcae" strokeWidth="5" />
          <circle cx="230" cy="119" r="21" fill="none" stroke="#d99a42" strokeWidth="2" />
          <path d="M70 115 L105 83 L183 82 L230 119 L117 119 L95 103" fill="none" stroke={`url(#gold-${type})`} strokeWidth="11" />
          <path d="M183 82 L192 34 L218 39 L205 91" fill="none" stroke={`url(#gold-${type})`} strokeWidth="12" />
          <path d="M193 34 L180 22 M193 34 L222 22" stroke="#d8d1c4" strokeWidth="6" />
          <path d="M100 82 Q115 64 150 68 L183 75" fill="none" stroke="#d8d1c4" strokeWidth="10" />
          <path d="M112 100 L163 100" stroke="#ffb347" strokeWidth="3" />
        </g>
      )}

      {type === "plate" && (
        <g transform="translate(45 24)">
          <path d="M20 28 L190 5 L220 35 L50 62 Z" fill="#d6d0c3" opacity=".18" />
          <path d="M20 28 L190 5 L220 35 L50 62 Z" fill={`url(#steel-${type})`} stroke="#f2d39e" strokeWidth="2" />
          <path d="M50 62 L220 35 L220 112 L50 140 Z" fill="#555b5d" stroke="#b8a17e" strokeWidth="2" />
          <path d="M20 28 L50 62 L50 140 L20 105 Z" fill="#303638" stroke="#b8a17e" strokeWidth="2" />
          {[0, 1, 2, 3].map((n) => (
            <g key={n}>
              <ellipse cx={75 + n * 38} cy={45 - n * 5} rx="6" ry="4" fill="#17191a" stroke="#e4c18a" strokeWidth="1.5" />
              <ellipse cx={75 + n * 38} cy={105 - n * 5} rx="6" ry="4" fill="#17191a" stroke="#e4c18a" strokeWidth="1.5" />
            </g>
          ))}
          <path d="M35 15 L195 -8 M233 28 L245 17" stroke="#ffb347" strokeDasharray="4 4" />
        </g>
      )}

      {type === "gear" && (
        <g transform="translate(150 85)">
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x="-8" y="-66" width="16" height="22" rx="2" fill="#c28b43" stroke="#f7d59d" strokeWidth="1" transform={`rotate(${i * 30})`} />
          ))}
          <circle r="53" fill={`url(#steel-${type})`} stroke="#f0c47e" strokeWidth="3" />
          <circle r="37" fill="#17191a" stroke="#dca14c" strokeWidth="5" />
          <circle r="15" fill="#777d80" stroke="#f1d19b" strokeWidth="3" />
          <circle r="6" fill="#17191a" />
          <path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="#d9a253" strokeWidth="2" opacity=".6" />
        </g>
      )}

      {type === "motor" && (
        <g transform="translate(150 86)" strokeLinejoin="round">
          <path d="M-80 -35 L-55 -50 L55 -50 L80 -35 L80 35 L55 50 L-55 50 L-80 35Z" fill={`url(#steel-${type})`} stroke="#e6c28c" strokeWidth="3" />
          <path d="M-55 -50 L-55 50 M-35 -50 L-35 50 M-15 -50 L-15 50 M5 -50 L5 50 M25 -50 L25 50 M45 -50 L45 50" stroke="#303638" strokeWidth="5" />
          <circle r="34" fill="#171a1b" stroke="#e3b66f" strokeWidth="4" />
          <circle r="19" fill="#777e80" stroke="#d8d2c6" strokeWidth="3" />
          <circle r="7" fill="#ffb347" />
          <path d="M80 -12 L105 -12 L105 12 L80 12" fill="#a6a9a5" stroke="#e6c28c" strokeWidth="2" />
          <path d="M-92 -24 L-80 -24 M-92 24 L-80 24" stroke="#ffb347" strokeWidth="5" />
        </g>
      )}

      {type === "electrical" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="22" y="37" width="94" height="91" rx="8" fill="#24292a" stroke="#e7bd7d" strokeWidth="3" />
          <rect x="34" y="50" width="70" height="63" rx="4" fill="#111516" stroke="#9b713b" />
          <path d="M55 37 V27 H83 V37" fill="none" stroke="#d7d2c8" strokeWidth="5" />
          <path d="M65 65 L53 87 H69 L60 104 L88 78 H72 L80 65Z" fill="#ffb347" />
          <rect x="170" y="53" width="91" height="66" rx="7" fill="#353a3b" stroke="#d5b17b" strokeWidth="3" />
          <path d="M184 68 H247 M184 81 H247 M184 94 H228" stroke="#a5a9a5" strokeWidth="3" />
          <path d="M116 82 C140 82 143 35 170 35 M116 105 C145 145 154 111 170 111" fill="none" stroke="#ffb347" strokeWidth="3" />
          <circle cx="170" cy="35" r="4" fill="#ffb347" />
          <circle cx="170" cy="111" r="4" fill="#ffb347" />
        </g>
      )}
    </svg>
  );
}

const specifications = [
  { icon: "ϟ", value: "60V", label: "Lithium-ion Battery" },
  { icon: "▣", value: "2000W", label: "BLDC Motor" },
  { icon: "◷", value: "3300 RPM", label: "Motor Speed" },
  { icon: "▰", value: "32Ah", label: "Battery Capacity" },
];

const methodology = [
  { number: "01", title: "Dismantling", description: "Removal of IC engine components and related parts." },
  { number: "02", title: "MS Plate Fabrication", description: "Custom motor mounting base using 5 mm MS plate." },
  { number: "03", title: "Gear Fabrication", description: "Helical gear fabricated to match the original profile." },
  { number: "04", title: "Shaft Modification", description: "Extended motor shaft with a keyway for torque transfer." },
  { number: "05", title: "Motor Mounting", description: "BLDC motor installation with careful alignment." },
  { number: "06", title: "Electrical Integration", description: "Battery, controller and electric accelerator setup." },
  { number: "07", title: "Testing & Validation", description: "Road testing and mechanical performance evaluation." },
];

const gallery = [
  { number: "01", title: "Original Scooter", subtitle: "Base vehicle", type: "scooter" },
  { number: "02", title: "MS Plate Fabrication", subtitle: "Custom motor mounting", type: "plate" },
  { number: "03", title: "Helical Gear", subtitle: "Power transmission", type: "gear" },
  { number: "04", title: "Motor Installation", subtitle: "BLDC motor assembly", type: "motor" },
  { number: "05", title: "Electrical Setup", subtitle: "Battery and controller", type: "electrical" },
];

const technologies = [
  "BLDC Motor",
  "Li-ion Battery",
  "Motor Controller",
  "Mechanical Fabrication",
  "Gear Assembly",
  "Shaft Modification",
  "Electrical Integration",
  "Testing & Validation",
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* PROJECT INTRODUCTION */}
        <motion.div
          className="gallery-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div className="projects-heading" variants={revealUp}>
            <span className="section-eyebrow">03 / SELECTED PROJECTS</span>
            <h2>
              Ideas into <span className="project-heading-highlight">engineering reality.</span>
            </h2>
          </motion.div>

          <motion.p className="projects-intro-text" variants={revealUp}>
            Engineering concepts transformed into practical solutions through design, fabrication and testing.
          </motion.p>

          <div className="projects-visual-decoration">
            <div className="decoration-grid" />
            <div className="decoration-orbit orbit-one" />
            <div className="decoration-orbit orbit-two" />
          </div>
        </motion.div>

        {/* FEATURED PROJECT */}
        <motion.div
          className="featured-project"
          variants={featuredReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          whileHover={{
            y: -5,
            transition: { duration: 0.35, ease: "easeOut" },
          }}
        >
          <div className="featured-image">
            <ElectricScooterVisual />
            <div className="image-top-label">
              <span>★</span> FEATURED PROJECT
            </div>
            <div className="image-bottom-label">
              <span>PROJECT SHOWCASE</span>
              <span>2025 — 2026</span>
            </div>
          </div>

          <div className="featured-content">
            <div className="project-meta">
              <span>ACADEMIC PROJECT</span>
              <span>2025 — 2026</span>
            </div>

            <h3>
              Conversion of a Conventional Scooter into{" "}
              <span>Hybrid Electric Scooter</span>
            </h3>

            <p className="project-description">
              Designed and developed an electric conversion system for a conventional scooter by integrating a 60V lithium-ion battery and a 2000W BLDC motor. The project involved mechanical modifications, motor mounting, gear fabrication, shaft modification and electrical integration. Petrol-engine integration and a self-charging hybrid system are identified as future developments.
            </p>

            <div className="project-status">
              <div className="status-completed">
                <span>✓</span> EV Conversion Completed
              </div>
              <div className="status-future">
                <span>◷</span> Hybrid Integration — Future Scope
              </div>
            </div>
          </div>

          <div className="specifications-card">
            <h4><span>⚙</span> KEY SPECIFICATIONS</h4>

            <div className="specifications-grid">
              {specifications.map((item) => (
                <div className="specification-item" key={item.label}>
                  <span className="specification-icon">{item.icon}</span>
                  <strong>{item.value}</strong>
                  <small>{item.label}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="project-documents">
            <a
              href="/documents/Project_Presentation.pptx"
              target="_blank"
              rel="noreferrer"
              className="document-card"
            >
              <span className="document-icon">▤</span>
              <span className="document-info">
                <strong>Project Presentation</strong>
                <small>View / Download PPT</small>
              </span>
              <span className="document-arrow">↗</span>
            </a>

            <a
              href="/documents/Hybrid_Electric_Scooter_Report.pdf"
              target="_blank"
              rel="noreferrer"
              className="document-card"
            >
              <span className="document-icon">▧</span>
              <span className="document-info">
                <strong>Detailed Project Report</strong>
                <small>View / Download PDF</small>
              </span>
              <span className="document-arrow">↗</span>
            </a>
          </div>
        </motion.div>

        {/* PROJECT METHODOLOGY */}
        <motion.div
          className="methodology-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          <motion.div className="subsection-heading" variants={revealUp}>
            <span>⌘</span> PROJECT METHODOLOGY
          </motion.div>

          <div className="methodology-track">
            {methodology.map((step) => (
              <motion.div
                className="methodology-step"
                key={step.number}
                variants={revealUp}
              >
                <div className="methodology-number">{step.number}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* GALLERY, TESTING AND SDG */}
        <div className="project-lower-grid">

          <motion.div
            className="gallery-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <motion.div className="subsection-heading" variants={revealUp}>
              <span>▧</span> PROJECT GALLERY
            </motion.div>

            <div className="gallery-grid">
              {gallery.map((item) => (
                <motion.div
                  className="gallery-card"
                  key={item.number}
                  variants={revealUp}
                  whileHover={{
                    y: -7,
                    scale: 1.025,
                    boxShadow: "0 12px 30px rgba(255, 179, 71, 0.14)",
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  <div className="gallery-artwork">
                    <div className="gallery-artwork-grid" />
                    <span className="gallery-artwork-number">{item.number}</span>
                    <span className="gallery-artwork-caption">
                      PROJECT / {item.number}
                    </span>
                    <GalleryArtwork type={item.type} />
                    <div className="gallery-artwork-line" />
                  </div>

                  <div className="gallery-overlay">
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="results-section"
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="subsection-heading">
              <span>▥</span> TESTING & RESULTS
            </div>

            <ul className="results-list">
              <li><span>✓</span> Smooth gear meshing during testing</li>
              <li><span>✓</span> Minimal vibration observed</li>
              <li><span>✓</span> Motor temperature within safe limits</li>
              <li><span>✓</span> Effective and responsive braking</li>
            </ul>
          </motion.div>

          <motion.div
            className="sdg-section"
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="subsection-heading">
              <span>✦</span> SDG CONTRIBUTION
            </div>

            <div className="sdg-grid">
              <div className="sdg-card sdg-seven">
                <strong>07</strong>
                <span>Affordable & Clean Energy</span>
              </div>
              <div className="sdg-card sdg-eleven">
                <strong>11</strong>
                <span>Sustainable Cities</span>
              </div>
              <div className="sdg-card sdg-thirteen">
                <strong>13</strong>
                <span>Climate Action</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* TECHNOLOGIES AND FUTURE SCOPE */}
        <div className="project-bottom-grid">

          <motion.div
            className="technologies-section"
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="subsection-heading">
              <span>⚒</span> KEY TECHNOLOGIES & TOOLS
            </div>

            <div className="technology-tags">
              {technologies.map((technology) => (
                <motion.span
                  key={technology}
                  whileHover={{
                    y: -3,
                    borderColor: "#ffb347",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {technology}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="future-scope-section"
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="subsection-heading">
              <span>◎</span> FUTURE SCOPE
            </div>

            <ul>
              <li>Integration of a secondary BLDC motor as a generator for self-charging.</li>
              <li>Development of a dual-mode electric and petrol operation system.</li>
              <li>Battery-voltage monitoring and automatic switching mechanism.</li>
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
