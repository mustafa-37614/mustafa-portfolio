import { useState } from 'react'
import './App.css'
import Chatbot from './Chatbot'

const WHATSAPP = '923185839363'
const MESSAGE = encodeURIComponent("Hi Mustaf Ali, I visited your portfolio and I'd like to discuss a project.")
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP}?text=${MESSAGE}`

const techStack = [
  { logo: 'react/react-original.svg', name: 'React', detail: 'Frontend development' },
  { logo: 'javascript/javascript-original.svg', name: 'JavaScript', detail: 'Web programming' },
  { logo: 'html5/html5-original.svg', name: 'HTML5', detail: 'Web structure' },
  { logo: 'css3/css3-original.svg', name: 'CSS3', detail: 'Web styling' },
  { logo: 'flutter/flutter-original.svg', name: 'Flutter', detail: 'Mobile development' },
  { logo: 'dart/dart-original.svg', name: 'Dart', detail: 'App programming' },
  { logo: 'git/git-original.svg', name: 'Git', detail: 'Version control' },
  { logo: 'github/github-original.svg', name: 'GitHub', detail: 'Code & repositories' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio" id="home">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>Mustaf Ali<span>.</span></a>
        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#tech-stack" onClick={closeMenu}>Tech Stack</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
        </div>
        <a href={WHATSAPP_LINK} className="nav-contact" target="_blank" rel="noreferrer">Let's Talk ↗</a>
      </nav>


      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="intro-label"><span className="status-dot"></span>AVAILABLE FOR PROJECTS</p>
          <h1>Building digital<br />experiences that<br /><span>move businesses forward.</span></h1>
          <p className="hero-description">
            I'm Mustaf Ali, a web and mobile developer focused on building modern,
            responsive websites and practical digital solutions for businesses.
          </p>
          <div className="hero-buttons">
            <a href="#portfolio" className="primary-button">Explore My Work ↗</a>
            <a href={WHATSAPP_LINK} className="secondary-button" target="_blank" rel="noreferrer">Get in Touch</a>
          </div>
          <div className="hero-footer">
            <span>WEB & MOBILE DEVELOPMENT · DIGITAL SOLUTIONS</span>
            <span>BASED IN PAKISTAN · WORKING WORLDWIDE</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="visual-card">
            <div className="visual-card-top"><span>MY CREATIVE SPACE</span><span>01 / 04</span></div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
            <div className="visual-center"><span className="center-symbol">M.</span></div>
            <div className="visual-card-bottom">
              <div><span className="mini-label">FOCUS</span><p>Web & Mobile</p></div>
              <div className="visual-arrow">↗</div>
            </div>
          </div>
          <div className="floating-tag"><span className="tag-dot"></span>Turning ideas into reality</div>
        </div>
      </section>


      {/* ABOUT */}
      <section className="about-section section-reveal" id="about">
        <div className="about-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>Technology meets<span> practical thinking.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-text">
            I'm Mustaf Ali, a computer science graduate and digital solutions builder
            passionate about creating useful technology and meaningful digital experiences.
          </p>
          <p className="about-text muted">
            My focus is on building responsive websites and mobile applications,
            exploring AI technologies, and turning ideas into practical products.
            I believe good technology should not only look great — it should solve real problems.
          </p>
          <div className="about-skills">
            <span>Web Development</span><span>React & JavaScript</span><span>Flutter & Dart</span>
            <span>AI & Technology</span><span>Problem Solving</span>
          </div>
        </div>
      </section>


      {/* TECH STACK */}
      <section className="tech-stack-section section-reveal" id="tech-stack">
        <div className="section-heading">
          <p className="section-label">02 / TECHNOLOGIES</p>
          <h2>Tools I work with.</h2>
          <p className="section-description">
            Technologies and tools I use to build websites, mobile apps, and digital projects.
          </p>
        </div>
        <div className="tech-stack-grid">
          {techStack.map((tech) => (
            <article className="tech-card" key={tech.name}>
              <div className={`tech-icon tech-${tech.name.toLowerCase().replace(/[^a-z]/g, '')}`}><img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.logo}`} alt={`${tech.name} logo`} loading="lazy" /></div>
              <h3>{tech.name}</h3>
              <p>{tech.detail}</p>
            </article>
          ))}
        </div>
      </section>


      {/* SERVICES */}
      <section className="services-section section-reveal" id="services">
        <div className="section-heading">
          <p className="section-label">03 / WHAT I DO</p>
          <h2>Services built around your goals.</h2>
          <p className="section-description">
            Practical web and mobile solutions to help businesses grow their online presence and bring their ideas to life.
          </p>
        </div>
        <div className="services-grid">
          <article className="service-card"><span className="service-number">01</span><h3>Business Websites</h3><p>Professional websites that introduce your business, communicate trust, and help customers find the information they need.</p><span className="service-arrow">↗</span></article>
          <article className="service-card"><span className="service-number">02</span><h3>Landing Pages</h3><p>Focused pages designed to present a product, service, or campaign with a clear message and call to action.</p><span className="service-arrow">↗</span></article>
          <article className="service-card"><span className="service-number">03</span><h3>Responsive Design</h3><p>Web experiences designed to adapt to phones, tablets, laptops, and desktop screens.</p><span className="service-arrow">↗</span></article>
          <article className="service-card"><span className="service-number">04</span><h3>Website Refresh</h3><p>Modernizing existing websites with cleaner layouts, improved usability, and updated visual design.</p><span className="service-arrow">↗</span></article>
          <article className="service-card"><span className="service-number">05</span><h3>Flutter App Development</h3><p>Building modern mobile applications using Flutter to create functional, user-friendly, and engaging app experiences.</p><span className="service-arrow">↗</span></article>
          <article className="service-card"><span className="service-number">06</span><h3>Cross-Platform Apps</h3><p>Developing mobile applications for Android and iOS using a shared codebase for efficient cross-platform development.</p><span className="service-arrow">↗</span></article>
        </div>
      </section>


      {/* PORTFOLIO */}
      <section className="projects-section section-reveal" id="portfolio">
        <div className="section-heading">
          <p className="section-label">04 / SELECTED WORK</p><h2>Projects & experiments.</h2>
          <p className="section-description">A growing collection of projects, concepts, and digital work.</p>
        </div>
        <div className="projects-grid">
          <article className="portfolio-project">
            <div className="portfolio-preview preview-cassava portfolio-image-preview">
              <img className="portfolio-preview-image cassava-project-image" src="/projects/cassava-shield-logo.jpg" alt="Cassava Shield project logo" loading="lazy" />
              <span className="preview-eyebrow image-eyebrow">AI · MOBILE APPLICATION</span>
            </div>
            <div className="portfolio-project-info">
              <div className="project-meta"><span className="project-status status-progress">IN PROGRESS</span></div>
              <h3>Cassava Shield</h3>
              <p>Mobile application for diagnosing cassava diseases from leaf images.</p>
              <div className="project-tags"><span>Flutter</span><span>Dart</span><span>AI / ML</span></div>
              <div className="project-links"><a href="https://github.com/mustafa-37614/Cassava-Disease-Shield" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            </div>
          </article>
          <article className="portfolio-project">
            <div className="portfolio-preview preview-portfolio portfolio-image-preview">
              <img className="portfolio-preview-image" src="/projects/mustaf-portfolio-homepage.png" alt="Screenshot of Mustaf Ali's portfolio website" loading="lazy" />
              <span className="preview-eyebrow image-eyebrow">WEB · PERSONAL WEBSITE</span>
            </div>
            <div className="portfolio-project-info">
              <div className="project-meta"><span className="project-status status-live">LIVE</span></div>
              <h3>Mustaf Ali Portfolio</h3>
              <p>Responsive portfolio showcasing web and mobile development skills, services, and projects.</p>
              <div className="project-tags"><span>React</span><span>JavaScript</span><span>CSS</span></div>
              <div className="project-links"><a href="https://mustaf-dev-portfolio.vercel.app/" target="_blank" rel="noreferrer">Live Website ↗</a><a href="https://github.com/mustafa-37614/mustafa-portfolio" target="_blank" rel="noreferrer">GitHub ↗</a></div>
            </div>
          </article>
          <article className="portfolio-project">
            <div className="portfolio-preview preview-gepco portfolio-image-preview">
              <img className="portfolio-preview-image" src="/projects/gedo-energy-homepage.png" alt="Gedo Energy Power Company website homepage screenshot" loading="lazy" />
              <span className="preview-eyebrow image-eyebrow">ENERGY · CORPORATE WEBSITE</span>
            </div>
            <div className="portfolio-project-info">
              <div className="project-meta"><span className="project-status status-progress">IN PROGRESS</span></div>
              <h3>Gedo Energy Power Company</h3>
              <p>Corporate website concept focused on a modern company presentation and clean layout.</p>
              <div className="project-tags"><span>Web Design</span><span>Frontend</span><span>Responsive UI</span></div>
              <div className="project-links"><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Discuss Project ↗</a></div>
            </div>
          </article>
        </div>
        <p className="portfolio-note">Projects are presented with their current status. More work and case studies will be added over time.</p>
      </section>


      {/* EXPERIENCE */}
      <section className="experience-section section-reveal" id="experience">
        <div className="experience-heading">
          <p className="section-label">05 / EXPERIENCE & JOURNEY</p><h2>Learning by building.</h2>
          <p className="section-description">My journey across technology, digital work, and real-world projects.</p>
        </div>
        <div className="journey-list">
          <article className="journey-item"><span className="journey-date">2025 — 2026</span><div><h3>AI & Machine Learning Internship</h3><p>Remote · Alphanetworks</p></div><span className="journey-type">INTERNSHIP</span></article>
          <article className="journey-item"><span className="journey-date">2025 — 2026</span><div><h3>Cassava Shield</h3><p>Cassava disease diagnosis · Mobile application project</p></div><span className="journey-type">PROJECT</span></article>
          <article className="journey-item"><span className="journey-date">CURRENT</span><div><h3>Web & Mobile Development</h3><p>Building responsive websites and practical digital experiences</p></div><span className="journey-type">FOCUS</span></article>
        </div>
      </section>


      {/* CONTACT */}
      <section className="contact-section section-reveal" id="contact">
        <p className="section-label">06 / GET IN TOUCH</p>
        <h2>Have an idea?<span> Let's build it.</span></h2>
        <p>Have a project in mind or need a website or mobile app for your business? Let's talk about it.</p>
        <div className="contact-buttons">
          <a href={WHATSAPP_LINK} className="primary-button" target="_blank" rel="noreferrer">Message Me on WhatsApp ↗</a>
          <a href="#home" className="secondary-button">Back to Top ↑</a>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">Mustaf Ali<span>.</span></a>
        <p>Building digital experiences, one project at a time.</p>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="footer-whatsapp">WhatsApp ↗</a>
        <span>© 2026 Mustaf Ali</span>
            </footer>

      <Chatbot />
    </main>
  )
}

export default App
