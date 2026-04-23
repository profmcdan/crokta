import './App.css'

const services = [
  {
    title: 'Software Engineering',
    description:
      'Custom web platforms, enterprise systems, APIs, cloud-native applications, and product delivery for complex operational environments.',
  },
  {
    title: 'AI & Machine Learning',
    description:
      'Fraud detection, predictive analytics, NLP, computer vision, graph intelligence, and real-time decision systems built for production.',
  },
  {
    title: 'IT Consulting',
    description:
      'Architecture design, transformation roadmaps, system modernization, cloud strategy, and governance for organizations scaling with intent.',
  },
  {
    title: 'Research & Innovation',
    description:
      'Applied research initiatives that turn advanced technical work into differentiated capabilities, tools, and business advantage.',
  },
]

const reasons = [
  'Engineering-first execution culture',
  'Research-driven innovation approach',
  'Scalable, secure, and resilient architectures',
  'Strong fit for fintech and high-transaction systems',
]

const stacks = [
  'Python, Django, FastAPI, Java, Spring Boot, .NET Core',
  'React, Node.js, REST APIs, GraphQL, distributed systems',
  'AWS, GCP, Azure, Docker, Kubernetes, Redis, RabbitMQ',
  'PyTorch, TensorFlow, ONNX, OpenCV, temporal graph models',
]

const sectors = [
  'Financial Services & Fintech',
  'Agribusiness & Supply Chain Systems',
  'Healthcare Technology',
  'Digital Commerce & FMCG',
  'Government & Public Sector Digitalization',
]

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Crokta home">
          <img src="/brand/logo-mark.png" alt="Crokta Engineering logo" />
          <div>
            <span>Crokta Engineering</span>
            <small>Progressive Transformations.</small>
          </div>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#expertise">Expertise</a>
          <a href="#industries">Industries</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="section-kicker">Engineering the future of intelligent systems</p>
            <h1>Technology solutions for businesses building what comes next.</h1>
            <p className="hero-text">
              Crokta Engineering delivers software systems, AI-driven capabilities, and enterprise
              transformation services for organizations that need reliable execution, modern
              architecture, and measurable progress.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get started
              </a>
              <a className="button button-secondary" href="#services">
                Explore services
              </a>
            </div>
          </div>

          <div className="hero-aside">
            <div className="hero-card hero-brand-card">
              <div className="hero-logo-wrap">
                <div className="hero-ring hero-ring-outer"></div>
                <div className="hero-ring hero-ring-inner"></div>
                <img src="/brand/logo-mark.png" alt="" aria-hidden="true" />
              </div>
              <div>
                <strong>Progressive Transformations</strong>
                <p>Forward-thinking engineering for digital growth, modernization, and intelligent operations.</p>
              </div>
            </div>

            <div className="hero-card hero-metric-card">
              <span>Core Strengths</span>
              <ul>
                <li>Enterprise software delivery</li>
                <li>AI/ML systems and fraud intelligence</li>
                <li>Cloud, architecture, and modernization</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="content-section overview-section">
          <div className="section-heading">
            <p className="section-kicker">Company Overview</p>
            <h2>Engineering depth aligned with business transformation.</h2>
          </div>

          <div className="overview-grid">
            <p>
              Crokta Engineering is a forward-thinking technology company focused on high-impact
              software solutions, advanced AI and machine learning systems, and enterprise IT
              consulting services.
            </p>
            <p>
              We operate at the intersection of engineering excellence, applied research, and
              practical execution, helping organizations modernize systems, unlock value, and
              compete more effectively across evolving digital markets.
            </p>
          </div>
        </section>

        <section className="content-section services-section" id="services">
          <div className="section-heading">
            <p className="section-kicker">Our Services</p>
            <h2>Core capabilities structured for modern enterprise needs.</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section showcase-section">
          <div className="showcase-illustration" aria-hidden="true">
            <div className="diagram-board">
              <div className="diagram-panel diagram-panel-main">
                <div className="diagram-bar"></div>
                <div className="diagram-chart"></div>
                <div className="diagram-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="diagram-panel diagram-panel-side">
                <div className="diagram-bar"></div>
                <div className="diagram-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-copy">
            <p className="section-kicker">Why Crokta</p>
            <h2>Built for organizations that care about reliability, scale, and intelligent execution.</h2>
            <div className="reason-list">
              {reasons.map((reason) => (
                <div className="reason-row" key={reason}>
                  <span></span>
                  <p>{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section expertise-section" id="expertise">
          <div className="section-heading">
            <p className="section-kicker">Technology Expertise</p>
            <h2>Modern tools and proven stacks selected for resilient delivery.</h2>
          </div>

          <div className="stack-grid">
            {stacks.map((stack) => (
              <article className="stack-card" key={stack}>
                <p>{stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section industries-section" id="industries">
          <div className="section-heading">
            <p className="section-kicker">Industry Focus</p>
            <h2>Relevant across sectors where precision and operational strength matter.</h2>
          </div>

          <div className="industry-grid">
            {sectors.map((sector) => (
              <article className="industry-card" key={sector}>
                <span>{sector}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="contact-copy">
            <p className="section-kicker">Engagement Model</p>
            <h2>Project-based delivery, dedicated teams, and long-term strategic support.</h2>
            <p>
              We partner with startups, financial institutions, enterprises, and public sector
              organizations seeking dependable engineering execution and progressive digital
              transformation.
            </p>
          </div>

          <a className="button button-primary" href="mailto:info@crokta.com">
            info@crokta.com
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-primary">
          <div className="footer-brand">
            <img src="/brand/logo-mark.png" alt="Crokta Engineering logo" />
            <div>
              <strong>Crokta Engineering</strong>
              <p>Progressive Transformations for software platforms, AI systems, and enterprise technology delivery.</p>
            </div>
          </div>
          <p className="footer-note">Crokta Engineering helps organizations modernize, scale, and compete through reliable software, applied intelligence, and transformation-focused consulting.</p>
        </div>

        <div className="footer-columns">
          <div>
            <span className="footer-label">Company</span>
            <a href="#services">Services</a>
            <a href="#expertise">Expertise</a>
            <a href="#industries">Industries</a>
          </div>
          <div>
            <span className="footer-label">Contact</span>
            <a href="https://crokta.com">crokta.com</a>
            <a href="mailto:info@crokta.com">info@crokta.com</a>
          </div>
          <div>
            <span className="footer-label">Focus Areas</span>
            <p>Software Engineering</p>
            <p>AI & Machine Learning</p>
            <p>IT Consulting & Transformation</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
