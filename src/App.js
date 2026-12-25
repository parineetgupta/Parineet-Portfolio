import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import axios from "axios";
import {
  ArrowUpRight,
  Award,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import "@/App.css";

const CONTACT_ENDPOINT = "https://formsubmit.co/ajax/parineet.gupta.dev@gmail.com";
const ASSETS = {
  resume: "/assets/Parineet_Gupta_Resume.pdf",
  certificate: "/assets/cojag-internship-certificate.jpg",
  paper: "/assets/AeroTempest_AI_Research_Paper.pdf",
  paper2: "/assets/India_Storm_Prediction_Platform_Paper.pdf",
};

const projects = [
  {
    id: "01",
    name: "GeoLith AI",
    eyebrow: "Geographical intelligence",
    description:
      "A live intelligence layer for weather, earthquakes, and the invisible systems shaping our atmosphere.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "MapLibre"],
    link: "https://ai-geographical-intelligence.vercel.app/",
    image: "/assets/projects/geolith-ai.jpg",
    tone: "violet",
    live: true,
  },
  {
    id: "02",
    name: "CropIntel AI",
    eyebrow: "Agricultural intelligence",
    description:
      "Precision agriculture platform combining CNN & YOLOv11 leaf diagnostics (R² = 0.75), Explainable AI overlays, and satellite weather monitoring.",
    tags: ["Python", "CNN", "YOLOv11", "Explainable AI"],
    link: "https://cropintel-ai-flame.vercel.app",
    image: "/assets/projects/cropintel-ai.jpg",
    tone: "lime",
    live: true,
  },
  {
    id: "03",
    name: "Customer Behavior Analysis",
    eyebrow: "Data analytics & BI",
    description:
      "Analyzed 3,900+ customer transactions ($59.76 avg order, 27% subscription rate) with SQL, Python, and Power BI to surface category and age-group revenue drivers.",
    tags: ["Power BI", "SQL", "Python", "Data Analysis"],
    link: "https://github.com/parineetgupta/customer_data_analysis",
    image: "/assets/projects/customer-behavior-dashboard.png",
    tone: "orange",
    live: false,
  },
  {
    id: "04",
    name: "MaxArc Auto Analytics",
    eyebrow: "Business intelligence",
    description:
      "Interactive Power BI dashboard tracking 149K+ ride-sharing bookings, fleet utilization, driver ratings, payment methods, and location-based KPIs.",
    tags: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    link: "https://github.com/parineetgupta/maxarc-powerbi",
    image: "/assets/projects/maxarc-powerbi.png",
    tone: "blue",
    live: false,
  },
  {
    id: "05",
    name: "SummitSphere",
    eyebrow: "Full-stack web application",
    description:
      "A premium documentary expedition platform featuring interactive 3D Three.js visuals, smooth GSAP & Lenis motion, user profiles, and Firebase-backed media management.",
    tags: ["Next.js", "TypeScript", "Three.js", "Firebase", "Tailwind CSS"],
    link: "https://summitspheree.vercel.app",
    image: "/assets/projects/summitsphere.png",
    tone: "violet",
    live: true,
  },
];

const skills = {
  "01 / Build": ["Python", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3", "React.js"],
  "02 / Intelligence": [
    "TensorFlow",
    "Keras",
    "Scikit-learn",
    "CNN",
    "Mask R-CNN",
    "OpenCV",
    "Computer Vision",
    "Deep Learning",
  ],
  "03 / Data": ["Power BI", "Advanced Excel", "Power Query", "DAX", "Pandas", "NumPy", "EDA"],
  "04 / Ship": [
    "FastAPI",
    "Node.js",
    "REST APIs",
    "PostgreSQL",
    "MySQL",
    "Git",
    "GitHub",
    "VS Code",
    "Google Colab",
    "Jupyter Notebook",
  ],
};

const navItems = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "education", label: "education" },
  { id: "skills", label: "skills" },
  { id: "research", label: "research" },
  { id: "uploads", label: "credentials" },
  { id: "contact", label: "contact" },
];

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

function App() {
  const [menu, setMenu] = useState(false);
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState(null);
  const formRef = useRef(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preview]);

  const sendContact = async (event) => {
    event.preventDefault();
    setStatus("Sending your note…");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const { data } = await axios.post(
        CONTACT_ENDPOINT,
        {
          ...payload,
          _subject: `Portfolio Inquiry: ${payload.subject || "New Message"}`,
          _template: "table",
        },
        { headers: { Accept: "application/json" } },
      );
      if (data?.success === "false" || data?.success === false) {
        setStatus(data.message || "Form activation pending — please check your email.");
        return;
      }
      setStatus("Message sent — I’ll be in touch soon.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("Could not send via form right now — please use Email me directly or WhatsApp.");
    }
  };

  return (
    <div className="site">
      <div className="noise" aria-hidden="true" />
      <div className="nav-wrap">
        <header className="nav">
          <button className="brand" data-testid="brand-home" onClick={() => scrollTo("home")}>
            <span className="kp-mark">PG</span>
            <span>
              Parineet
              <br />
              <em>Gupta</em>
            </span>
          </button>
          <nav className={menu ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                data-testid={`nav-${item.id}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <a
              className="nav-pill"
              data-testid="nav-email-button"
              href="mailto:parineet.gupta.dev@gmail.com?subject=Portfolio%20Inquiry"
              aria-label="Email Parineet Gupta directly"
            >
              <Mail size={13} /> <span>Email</span>
            </a>
            <a
              className="nav-pill nav-pill-whatsapp"
              data-testid="nav-whatsapp-button"
              href="https://wa.me/919370787907?text=Hi%20Parineet%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noreferrer"
              aria-label="Connect on WhatsApp"
            >
              <MessageCircle size={13} /> <span>WhatsApp</span>
            </a>
            <a
              className="resume-btn"
              data-testid="nav-resume-button"
              href={ASSETS.resume}
              download="Parineet_Gupta_Resume.pdf"
            >
              <Download size={14} /> Resume
            </a>
            <button
              className="menu-btn"
              data-testid="mobile-menu-button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </header>
      </div>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p
                className="eyebrow"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                AI / ML · FULL-STACK · DATA
              </motion.p>
              <h1 data-testid="hero-heading">
                <span className="masked-line">Building</span>
                <span className="masked-line accent-text">intelligent</span>
                <span className="masked-line">solutions.</span>
              </h1>
              <p className="hero-desc" data-testid="hero-description">
                Computer Science undergraduate translating code, data, and machine learning into
                practical systems — seeking Software Engineer, AI/ML Engineer, or Data Analyst
                roles.
              </p>
              <div className="hero-actions">
                <button
                  className="primary-btn"
                  data-testid="hero-projects-button"
                  onClick={() => scrollTo("projects")}
                >
                  Explore projects <ArrowUpRight size={16} />
                </button>
                <button
                  className="text-btn"
                  data-testid="hero-contact-button"
                  onClick={() => scrollTo("contact")}
                >
                  Let’s connect <span>↗</span>
                </button>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Nagpur, Maharashtra, India</span>
            <span className="availability">
              <i /> Open to meaningful opportunities
            </span>
            <span>Scroll to explore ↓</span>
          </div>
        </section>

        <div className="marquee" aria-label="Areas of practice">
          <div className="marquee-track">
            {[0, 1].map((loop) => (
              <div className="marquee-group" key={loop} aria-hidden={loop === 1}>
                <span>
                  AI / ML <b>✳</b> COMPUTER VISION <b>✳</b> FULL-STACK SYSTEMS <b>✳</b> DATA
                  STORIES <b>✳</b> GEOSPATIAL INTELLIGENCE <b>✳</b> DEEP LEARNING <b>✳</b>
                </span>
                <span>
                  AI / ML <b>✳</b> COMPUTER VISION <b>✳</b> FULL-STACK SYSTEMS <b>✳</b> DATA
                  STORIES <b>✳</b> GEOSPATIAL INTELLIGENCE <b>✳</b> DEEP LEARNING <b>✳</b>
                </span>
              </div>
            ))}
          </div>
        </div>

        <section className="section-shell section-pad about" id="about">
          <Reveal>
            <p className="section-index">01 / About</p>
            <div className="split-heading">
              <h2 data-testid="about-heading">
                Curiosity is
                <br />
                <span>the core stack.</span>
              </h2>
              <div className="about-body">
                <p>
                  I’m Parineet Gupta, a Computer Science and Engineering undergraduate at G H
                  Raisoni University, Nagpur. Comfortable moving from raw data (SQL, Pandas, Power
                  BI) to a working application (FastAPI, PostgreSQL, TensorFlow, OpenCV).
                </p>
                <p>
                  From geographical intelligence and weather monitoring to computer vision,
                  agriculture, and analytics — I build to understand the problem, then make the
                  solution feel inevitable.
                </p>
              </div>
            </div>
          </Reveal>
          <div className="highlight-grid">
            {[
              "AI & Machine Learning",
              "Full-Stack Development",
              "Data Analytics",
              "Real-world Projects",
            ].map((item, i) => (
              <Reveal key={item} delay={i * 0.06}>
                <div className="highlight-card" data-testid={`highlight-${i + 1}`}>
                  <span>0{i + 1}</span>
                  <strong>{item}</strong>
                  <ArrowUpRight size={18} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-shell section-pad experience" id="experience">
          <Reveal>
            <p className="section-index">02 / Experience</p>
            <div className="experience-grid">
              <div className="experience-lead">
                <h2>
                  Work that
                  <br />
                  <span>meets reality.</span>
                </h2>
                <p className="lede">
                  Hands-on industry engineering combining deep learning pipelines, RESTful FastAPI
                  services, PostgreSQL storage, and real-time React dashboards.
                </p>
              </div>
              <div className="timeline-card">
                <div className="timeline-top">
                  <span className="tag">INTERNSHIP · COMPLETED</span>
                  <span>JUN 08, 2026 — OCT 28, 2026</span>
                </div>
                <h3>
                  AI/ML Intern <small>↗</small>
                </h3>
                <p>COJAG Smart Technology Pvt. Ltd. · Nagpur, Maharashtra, India</p>
                <ul>
                  {[
                    "Built application features combining deep learning prediction models with FastAPI, React, and PostgreSQL.",
                    "Designed and implemented RESTful API endpoints in FastAPI connected to PostgreSQL for multi-source data.",
                    "Built React dashboards visualizing geospatial and meteorological data for real-time weather insights.",
                    "Collaborated with the development team to debug production issues, refine UI components, and reduce load times.",
                    "Supported software documentation and testing as part of the team's development workflow.",
                  ].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="timeline-actions">
                  <button
                    type="button"
                    className="cert-btn"
                    onClick={() =>
                      setPreview({
                        title: "COJAG Smart Technology — Internship Certificate",
                        src: ASSETS.certificate,
                        downloadName: "cojag-internship-certificate.jpg",
                      })
                    }
                  >
                    <Award size={14} /> View completion certificate ↗
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section-shell section-pad projects-section" id="projects">
          <Reveal>
            <p className="section-index">03 / Selected Projects</p>
            <div className="split-heading">
              <h2>
                Proof of
                <br />
                <span>practice.</span>
              </h2>
              <p className="lede">
                Six directions where data, intelligence, and a useful interface became one thing.
              </p>
            </div>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index * 0.05}
                className={index === 0 || index === 5 ? "project-feature-wrap" : "project-card-wrap"}
              >
                <article
                  className={`project-card ${project.tone} ${index === 0 || index === 5 ? "project-feature" : ""}`}
                  data-testid={`project-card-${project.id}`}
                >
                  <div className="project-art has-cover">
                    <img
                      className="project-cover"
                      src={project.image}
                      alt={`${project.name} preview`}
                      loading="lazy"
                    />
                    <span className="project-number">{project.id}</span>
                  </div>
                  <div className="project-meta">
                    <div>
                      <p className="eyebrow">{project.eyebrow}</p>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                    </div>
                    <div className="project-foot">
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`project-link-${project.id}`}
                      >
                        {project.live ? "View live" : "View repository"} <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-shell section-pad education" id="education">
          <Reveal>
            <p className="section-index">04 / Education</p>
            <div className="education-grid">
              <div className="education-lead">
                <h2>
                  Still learning.
                  <br />
                  <span>Always building.</span>
                </h2>
                <p className="lede">
                  Undergraduate academic foundation in Computer Science and Engineering — building
                  practical AI, data, and full-stack systems alongside coursework.
                </p>
                <p className="edu-meta">
                  <strong>Certifications:</strong> Artificial Intelligence &amp; Machine Learning ·
                  Power BI &amp; Data Analytics · Python &amp; Database Management
                </p>
                <p className="edu-meta">
                  <strong>Languages:</strong> English (Professional) · Hindi (Native) · Marathi
                  (Professional)
                </p>
              </div>

              <div className="edu-card" data-testid="education-card">
                <div className="edu-card-top">
                  <span className="edu-status">
                    <i /> CURRENTLY PURSUING
                  </span>
                  <span className="edu-duration">MAY 2023 — MAY 2027</span>
                </div>

                <div className="edu-degree-row">
                  <div className="edu-icon-box" aria-hidden="true">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3>Bachelor of Technology (B.Tech)</h3>
                    <p className="edu-branch">Computer Science and Engineering (CSE)</p>
                    <p className="edu-uni">G H Raisoni University · Nagpur, Maharashtra, India</p>
                  </div>
                </div>

                <div className="edu-timeline" aria-label="Academic timeline">
                  <div className="edu-step is-done">
                    <span className="edu-dot" />
                    <div>
                      <span className="edu-step-date">May 2023</span>
                      <p>Started B.Tech in Computer Science and Engineering</p>
                    </div>
                  </div>
                  <div className="edu-step is-active">
                    <span className="edu-dot" />
                    <div>
                      <span className="edu-step-date">2023 – 2027 · In Progress</span>
                      <p>Undergraduate academic journey — Currently Pursuing</p>
                    </div>
                  </div>
                  <div className="edu-step">
                    <span className="edu-dot" />
                    <div>
                      <span className="edu-step-date">May 2027</span>
                      <p>Expected graduation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section-shell section-pad skills-section" id="skills">
          <Reveal>
            <p className="section-index">05 / Technical Skills</p>
            <div className="split-heading">
              <h2>
                Many tools.
                <br />
                <span>One instinct.</span>
              </h2>
              <p className="lede">
                No invented percentages. Just a working vocabulary shaped by real builds,
                experiments, and the discipline to keep learning.
              </p>
            </div>
          </Reveal>
          <div className="skills-grid">
            {Object.entries(skills).map(([title, items], index) => (
              <Reveal key={title} delay={index * 0.05}>
                <div className="skill-card">
                  <div className="skill-title">
                    {title}
                    <span>↗</span>
                  </div>
                  <div className="skill-pills">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        data-testid={`skill-${skill.toLowerCase().replaceAll(" ", "-")}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-shell section-pad research" id="research">
          <Reveal>
            <p className="section-index">06 / Research</p>
            <div className="research-card">
              <div>
                <p className="eyebrow">IEEE MANUSCRIPT · IN PROGRESS</p>
                <h2>
                  Aerotempest
                  <br />
                  <span>AI</span>
                </h2>
                <p className="research-subtitle">
                  An Explainable Artificial Intelligence-Based Global Storm Intelligence Platform
                  Integrating Interactive Geospatial Visualization and Real-Time Meteorological Data
                </p>
                <p className="research-copy">
                  A web-based storm intelligence framework unifying historical weather records, live
                  observations, and multi-day forecasts in one interactive geospatial dashboard —
                  designed with a modular architecture for future ML, radar, and XAI (SHAP/LIME)
                  extensions.
                </p>
                <div className="research-tags">
                  React · FastAPI · PostgreSQL · MapLibre GL · OpenStreetMap · Open-Meteo ·
                  TypeScript
                </div>
                <div className="research-actions">
                  <a
                    className="primary-btn"
                    href={ASSETS.paper}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="research-read-button"
                  >
                    Read Paper <ExternalLink size={15} />
                  </a>
                  <a
                    className="cert-btn"
                    href={ASSETS.paper}
                    download="AeroTempest_AI_Research_Paper.pdf"
                    data-testid="research-download-button"
                  >
                    <Download size={14} /> Download PDF
                  </a>
                </div>
              </div>
              <a
                className="paper-orbit"
                href={ASSETS.paper}
                target="_blank"
                rel="noreferrer"
                aria-label="Open AeroTempest AI research paper PDF"
              >
                <div className="paper-ring" />
                <span>
                  IEEE FORMAT
                  <br />
                  OPEN PDF ↗
                </span>
              </a>
            </div>
            <div className="research-card" style={{ marginTop: "24px" }}>
              <div>
                <p className="eyebrow">IEEE MANUSCRIPT · 2026</p>
                <h2>
                  India Storm
                  <br />
                  <span>Prediction Platform</span>
                </h2>
                <p className="research-subtitle">
                  An AI-Driven Multi-Model System for Localized Storm Risk Forecasting and Decision
                  Support
                </p>
                <p className="research-copy">
                  A full-stack AI-driven forecasting system combining multiple machine learning
                  classifiers (Random Forest, Logistic Regression, Gradient Boosting, and MLP), live
                  Open-Meteo APIs, SQLite caching, fallback heuristics, and an interactive React
                  dashboard to estimate localized storm risk across 70+ Indian cities with
                  explainable insights.
                </p>
                <div className="research-tags">
                  Python · FastAPI · SQLAlchemy · SQLite · React · Vite · Scikit-learn · Open-Meteo
                </div>
                <div className="research-actions">
                  <a
                    className="primary-btn"
                    href={ASSETS.paper2}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="research-read-button-2"
                  >
                    Read Paper <ExternalLink size={15} />
                  </a>
                  <a
                    className="cert-btn"
                    href={ASSETS.paper2}
                    download="India_Storm_Prediction_Platform_Paper.pdf"
                    data-testid="research-download-button-2"
                  >
                    <Download size={14} /> Download PDF
                  </a>
                </div>
              </div>
              <a
                className="paper-orbit"
                href={ASSETS.paper2}
                target="_blank"
                rel="noreferrer"
                aria-label="Open India Storm Prediction Platform research paper PDF"
              >
                <div className="paper-ring" />
                <span>
                  IEEE FORMAT
                  <br />
                  OPEN PDF ↗
                </span>
              </a>
            </div>
          </Reveal>
        </section>

        <section className="section-shell section-pad uploads" id="uploads">
          <Reveal>
            <p className="section-index">07 / Certifications &amp; Credentials</p>
            <div className="split-heading">
              <h2>
                Resume &amp;
                <br />
                <span>credentials.</span>
              </h2>
              <p className="lede">
                Official documents and verified records — ready to inspect online or download as PDF
                and image files.
              </p>
            </div>
          </Reveal>
          <div className="credentials-grid">
            <Reveal delay={0.05}>
              <div className="credential-card" data-testid="artifact-resume-card">
                <div className="credential-top">
                  <span className="credential-eyebrow">
                    <FileText size={14} /> CURRICULUM VITAE · PDF
                  </span>
                  <span className="credential-badge">UPDATED 2026</span>
                </div>
                <h3>Parineet Gupta</h3>
                <p className="credential-sub">
                  B.Tech in Computer Science &amp; Engineering · G H Raisoni University (May 2027)
                </p>
                <div className="credential-specs">
                  <div>
                    <span>Target roles</span>
                    <strong>Software · AI/ML · Data Analyst</strong>
                  </div>
                  <div>
                    <span>Core stack</span>
                    <strong>FastAPI · React · TensorFlow · Power BI</strong>
                  </div>
                  <div>
                    <span>Languages</span>
                    <strong>English · Hindi · Marathi</strong>
                  </div>
                </div>
                <div className="credential-actions">
                  <a
                    className="primary-btn"
                    href={ASSETS.resume}
                    download="Parineet_Gupta_Resume.pdf"
                  >
                    <Download size={15} /> Download Resume
                  </a>
                  <a className="cert-btn" href={ASSETS.resume} target="_blank" rel="noreferrer">
                    Open PDF <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="credential-card" data-testid="artifact-certificate-card">
                <div className="credential-top">
                  <span className="credential-eyebrow">
                    <Award size={14} /> INTERNSHIP CERTIFICATE · VERIFIED
                  </span>
                  <span className="credential-badge">JUN – OCT 2026</span>
                </div>
                <h3>COJAG Smart Technology Pvt. Ltd.</h3>
                <p className="credential-sub">
                  AI/ML Intern · Software Department · Nagpur, Maharashtra (08 Jun – 28 Oct 2026)
                </p>
                <div className="credential-certs">
                  <span className="credential-certs-label">Additional Certifications</span>
                  <div className="skill-pills">
                    <span>AI &amp; Machine Learning</span>
                    <span>Power BI &amp; Data Analytics</span>
                    <span>Python &amp; Database Management</span>
                  </div>
                </div>
                <div className="credential-actions">
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() =>
                      setPreview({
                        title: "COJAG Smart Technology — Internship Certificate",
                        src: ASSETS.certificate,
                        downloadName: "cojag-internship-certificate.jpg",
                      })
                    }
                  >
                    <Award size={15} /> View Certificate
                  </button>
                  <a
                    className="cert-btn"
                    href={ASSETS.certificate}
                    download="cojag-internship-certificate.jpg"
                  >
                    Download <Download size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell section-pad contact" id="contact">
          <Reveal>
            <p className="section-index">08 / Contact</p>
            <div className="contact-grid">
              <div className="contact-lead">
                <h2 data-testid="contact-heading">
                  Have an idea?
                  <br />
                  <span>Let’s make it intelligent.</span>
                </h2>
                <p className="lede">
                  I’m interested in connecting with developers, recruiters, and people working on
                  ambitious ideas.
                </p>
                <div className="direct-links">
                  <a href="mailto:parineet.gupta.dev@gmail.com" data-testid="email-link">
                    <Mail size={16} /> parineet.gupta.dev@gmail.com
                  </a>
                  <a href="tel:+919370787907" data-testid="phone-link">
                    +91 9370787907
                  </a>
                  <span>
                    <MapPin size={16} /> Nagpur, Maharashtra, India
                  </span>
                </div>
                <div className="quick-connect-row">
                  <a
                    className="primary-btn"
                    href="mailto:parineet.gupta.dev@gmail.com?subject=Portfolio%20Inquiry"
                    data-testid="direct-mail-button"
                  >
                    <Mail size={15} /> Email me directly <ArrowUpRight size={15} />
                  </a>
                  <a
                    className="cert-btn"
                    href="https://wa.me/919370787907?text=Hi%20Parineet%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
                    target="_blank"
                    rel="noreferrer"
                    data-testid="whatsapp-link"
                  >
                    <MessageCircle size={15} /> WhatsApp <ArrowUpRight size={15} />
                  </a>
                </div>
                <div className="social-links">
                  <a
                    href="https://github.com/parineetgupta"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="github-link"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/parineetgupta"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="linkedin-link"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </div>
              </div>
              <form
                className="contact-form"
                ref={formRef}
                onSubmit={sendContact}
                data-testid="contact-form"
              >
                <label>
                  Name
                  <input
                    name="name"
                    required
                    minLength="2"
                    placeholder="Your name"
                    data-testid="contact-name-input"
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    data-testid="contact-email-input"
                  />
                </label>
                <label>
                  Subject
                  <input
                    name="subject"
                    required
                    placeholder="What are we building?"
                    data-testid="contact-subject-input"
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    required
                    minLength="10"
                    rows="4"
                    placeholder="Tell me a little about it…"
                    data-testid="contact-message-input"
                  />
                </label>
                <button className="primary-btn" type="submit" data-testid="contact-submit-button">
                  <Send size={15} /> Send message
                </button>
                {status && (
                  <p className="form-status" data-testid="contact-status">
                    {status}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer section-shell">
        <div className="footer-brand">
          <span className="kp-mark">PG</span>
          <span>
            Turning ideas into
            <br />
            <em>intelligent solutions.</em>
          </span>
        </div>
        <span>© {new Date().getFullYear()} Parineet Gupta</span>
        <button data-testid="footer-top-button" onClick={() => scrollTo("home")}>
          Back to top ↑
        </button>
      </footer>

      {preview && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={() => setPreview(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span>{preview.title}</span>
              <div className="lightbox-actions">
                <a href={preview.src} download={preview.downloadName}>
                  <Download size={14} /> Download
                </a>
                <button type="button" aria-label="Close preview" onClick={() => setPreview(null)}>
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="lightbox-body">
              <img src={preview.src} alt={preview.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
