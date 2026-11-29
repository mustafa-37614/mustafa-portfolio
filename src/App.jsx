
import { useState } from 'react'
import './App.css'

const WHATSAPP = '923185839363'
const MESSAGE = encodeURIComponent(
  "Hi Mustafa, I visited your portfolio and I'd like to discuss a project."
)
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP}?text=${MESSAGE}`

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio" id="home">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          Mustafa<span>.</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
        </div>

        <a
          href={WHATSAPP_LINK}
          className="nav-contact"
          target="_blank"
          rel="noreferrer"
        >
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="intro-label">
            <span className="status-dot"></span>
            AVAILABLE FOR PROJECTS
          </p>

          <h1>
            Building digital
            <br />
            experiences that
            <br />
            <span>move businesses forward.</span>
          </h1>

          <p className="hero-description">
            I'm Mustafa Ali, a web developer focused on building modern,
            responsive websites and practical digital solutions for businesses.
          </p>

          <div className="hero-buttons">
            <a href="#portfolio" className="primary-button">
              Explore My Work ↗
            </a>
            <a
              href={WHATSAPP_LINK}
              className="secondary-button"
              target="_blank"
              rel="noreferrer"
            >
              Get in Touch
            </a>
          </div>

          <div className="hero-footer">
            <span>WEB DEVELOPMENT · DIGITAL SOLUTIONS</span>
            <span>BASED IN PAKISTAN · WORKING WORLDWIDE</span>
          </div>
        </div>

        {/* HERO GRAPHIC */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="visual-card">
            <div className="visual-card-top">
              <span>MY CREATIVE SPACE</span>
              <span>01 / 04</span>
            </div>

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="visual-center">
              <span className="center-symbol">M.</span>
            </div>

            <div className="visual-card-bottom">
              <div>
                <span className="mini-label">FOCUS</span>
                <p>Web & Digital</p>
              </div>
              <div className="visual-arrow">↗</div>
            </div>
          </div>

          <div className="floating-tag">
            <span className="tag-dot"></span>
            Turning ideas into reality
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section section-reveal" id="about">
        <div className="about-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            Technology meets
            <span> practical thinking.</span>
          </h2>
        </div>

        <div className="about-content">
          <p className="about-text">
            I'm Mustafa Ali, a computer science graduate and digital solutions
            builder passionate about creating useful technology and meaningful
            digital experiences.
          </p>

          <p className="about-text muted">
            My focus is on building responsive websites, exploring AI
            technologies, and turning ideas into practical products. I believe
            good technology should not only look great — it should solve real
            problems.
          </p>

          <div className="about-skills">
            <span>Web Development</span>
            <span>React & JavaScript</span>
            <span>AI & Technology</span>
            <span>Problem Solving</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-reveal" id="services">
        <div className="section-heading">
          <p className="section-label">02 / WHAT I DO</p>
          <h2>Services built around your goals.</h2>
          <p className="section-description">
            Practical web solutions to help businesses establish and improve
            their online presence.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <h3>Business Websites</h3>
            <p>
              Professional websites that introduce your business, communicate
              trust, and help customers find the information they need.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">02</span>
            <h3>Landing Pages</h3>
            <p>
              Focused pages designed to present a product, service, or campaign
              with a clear message and call to action.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">03</span>
            <h3>Responsive Design</h3>
            <p>
              Web experiences designed to adapt to phones, tablets, laptops,
              and desktop screens.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">04</span>
            <h3>Website Refresh</h3>
            <p>
              Modernizing existing websites with cleaner layouts, improved
              usability, and updated visual design.
            </p>
            <span className="service-arrow">↗</span>
          </article>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="projects-section section-reveal" id="portfolio">
        <div className="section-heading">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>Projects & experiments.</h2>
          <p className="section-description">
            A growing collection of projects, concepts, and digital work.
          </p>
        </div>

        <a
          href={WHATSAPP_LINK}
          className="project-card"
          target="_blank"
          rel="noreferrer"
          aria-label="Ask about the GEPCO website project on WhatsApp"
        >
          <div className="project-preview project-gepco">
            <div className="project-preview-content">
              <span>ENERGY · CORPORATE WEBSITE</span>
              <h3>GEPCO</h3>
              <p>Powering communities through energy solutions.</p>
              <div className="project-preview-lines">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="project-view">DISCUSS THIS PROJECT ↗</span>
            </div>
          </div>

          <div className="project-info">
            <div>
              <h3>Gedo Energy Power Company</h3>
              <p>Corporate website project · In development</p>
            </div>
            <span className="project-status">IN PROGRESS</span>
          </div>
        </a>

        <p className="portfolio-note">
          More projects and case studies will be added as they are completed.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section section-reveal" id="experience">
        <div className="experience-heading">
          <p className="section-label">04 / EXPERIENCE & JOURNEY</p>
          <h2>Learning by building.</h2>
          <p className="section-description">
            My journey across technology, digital work, and real-world projects.
          </p>
        </div>

        <div className="journey-list">
          <article className="journey-item">
            <span className="journey-date">2025 — 2026</span>
            <div>
              <h3>AI & Machine Learning Internship</h3>
              <p>Remote · Alphanetworks</p>
            </div>
            <span className="journey-type">INTERNSHIP</span>
          </article>

          <article className="journey-item">
            <span className="journey-date">2025 — 2026</span>
            <div>
              <h3>Cassava Disease Shield</h3>
              <p>AI-assisted disease detection · Mobile application project</p>
            </div>
            <span className="journey-type">PROJECT</span>
          </article>

          <article className="journey-item">
            <span className="journey-date">CURRENT</span>
            <div>
              <h3>Web Development</h3>
              <p>Building responsive websites and practical digital experiences</p>
            </div>
            <span className="journey-type">FOCUS</span>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-reveal" id="contact">
        <p className="section-label">05 / GET IN TOUCH</p>
        <h2>
          Have an idea?
          <span> Let's build it.</span>
        </h2>
        <p>
          Have a project in mind or need a website for your business?
          Let's talk about it.
        </p>

        <div className="contact-buttons">
          <a
            href={WHATSAPP_LINK}
            className="primary-button"
            target="_blank"
            rel="noreferrer"
          >
            Message Me on WhatsApp ↗
          </a>
          <a href="#home" className="secondary-button">
            Back to Top ↑
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          Mustafa<span>.</span>
        </a>
        <p>Building digital experiences, one project at a time.</p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="footer-whatsapp"
        >
          WhatsApp ↗
        </a>
        <span>© 2026 Mustafa Ali</span>
      </footer>
    </main>
  )
}

export default App
