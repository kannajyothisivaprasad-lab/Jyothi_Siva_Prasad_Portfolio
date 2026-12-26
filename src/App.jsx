
import React, { useEffect, useState } from "react";
import "./App.css";

const IMG = "/image/";

const skills = [
  ["Python", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"],
  ["SQL", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"],
  ["HTML5", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
  ["CSS3", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"],
  ["JavaScript", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"],
  ["React.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
  ["Django", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"],
  ["Flask", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg"],
  ["Bootstrap", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"],
  ["MySQL", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"],
  ["Git", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"],
  ["GitHub", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"],
  ["Pandas", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg"],
  ["NumPy", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg"],
  ["Power BI", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powerbi/powerbi-original.svg"]
];

const projects = [
  {
    title: "UniTrack AI",
    number: "01",
    image: "unitrack-ai-project.png",
    description:
      "A university management platform featuring student attendance, fee management, assignments, face recognition and analytics.",
    technologies: ["Python", "Flask", "MySQL", "AI", "Power BI"],
    github: "https://github.com/kannajyothisivaprasad-lab/UniTrack-AI",
    demo: "https://unitrack-ai.onrender.com"
  },
  {
    title: "Milk Management System",
    number: "02",
    image: "milk-management-project.png",
    description:
      "A Django-based application designed to manage milk collection records and daily dairy operations.",
    technologies: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/kannajyothisivaprasad-lab/Milk-Management-System",
    demo: "https://kannasrinu.pythonanywhere.com/register"
  }
];

const certificates = [
  {
    title: "Certificate of Appreciation",
    organization: "Codex Techno",
    image: "codex-appreciation-certificate.png"
  },
  {
    title: "Python Development Internship",
    organization: "Zaalima Development",
    image: "zaalima-python-internship.png"
  },
  {
    title: "Python Development Training",
    organization: "Zaalima Development",
    image: "zaalima-python-training-certificate.png"
  },
  {
    title: "Research Paper Publication",
    organization: "IJCT",
    image: "ijct-publication-certificate.png"
  }
];

function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="section-heading reveal">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMouse({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["University", "education"],
    ["Internship", "internship"],
    ["Projects", "projects"],
    ["Achievements", "achievements"],
    ["Certificates", "certificates"],
    ["Contact", "contact"]
  ];

  return (
    <div className="portfolio">
      <div
        className="cursor-glow"
        style={{ left: mouse.x, top: mouse.y }}
      />

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          KANNA JSP<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content reveal">
          <span className="hero-label">WELCOME TO MY PORTFOLIO</span>
          <h1>
            Hi, I'm <span>JYOTHI SIVA PRASAD KANNA</span>
          </h1>
          <h2>Python Full Stack Developer</h2>
          <p>
            B.Tech graduate and aspiring software developer. I enjoy
            creating responsive websites and practical applications
            using Python, React.js and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn pink-btn">
              Explore My Projects
            </a>
            <a href="#contact" className="btn outline-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/kannajyothisivaprasad-lab" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/jyothi-siva-prasad-kanna-00126b251" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-profile reveal">
          <div className="profile-frame">
            <img src={`${IMG}profile.png`} alt="Jyothi Siva Prasad" />
          </div>
          <div className="profile-caption">
            <span className="status-dot" />
            Open to opportunities
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <SectionTitle
          label="GET TO KNOW ME"
          title="About Me"
          subtitle="A little introduction about my journey."
        />

        <div className="about-card reveal">
          <div className="about-number">01</div>
          <div>
            <h3>Hello! I'm Jyothi Siva Prasad</h3>
            <p>
              I am a B.Tech graduate and aspiring Python Full Stack
              Developer. I have knowledge of Python, SQL, HTML, CSS,
              JavaScript, React.js, Django, Flask and MySQL. I am
              interested in building user-friendly web applications,
              learning new technologies and solving real-world problems.
            </p>
            <a href="#contact" className="text-link">Let's connect ↗</a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <SectionTitle
          label="MY TOOLKIT"
          title="Technical Skills"
          subtitle="Technologies and tools I work with."
        />

        <div className="skills-grid">
          {skills.map(([name, logo], index) => (
            <div className="skill-card reveal" key={name}
              style={{ "--delay": `${(index % 5) * 70}ms` }}>
              <div className="skill-logo">
                <img src={logo} alt={name} loading="lazy" />
              </div>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* UNIVERSITY */}
      <section className="section university-section" id="education">
        <SectionTitle
          label="ACADEMIC BACKGROUND"
          title="My University"
          subtitle="My educational journey."
        />

        <div className="university-card reveal">
          <div className="university-logo">
            <img src={`${IMG}university-logo.png`} alt="University logo" />
          </div>
          <div className="university-details">
            <span className="university-tag">BACHELOR'S DEGREE</span>
            <h3>Dhanalakshmi Srinivasan University</h3>
            <p>Samayapuram, Tiruchirappalli</p>
            <p>Bachelor of Technology (B.Tech)</p>
            <p>Branch: Computer Science and Engineering</p>
            <p>Graduation Year: 2026</p>
          </div>
        </div>

        <div className="campus-gallery reveal">
          <img src={`${IMG}university-campus.png`} alt="University campus" />
          <img src={`${IMG}university-folder.png`} alt="University memory" />
        </div>
      </section>

      {/* INTERNSHIP */}
      <section className="section internship-section" id="internship">
        <SectionTitle
          label="PRACTICAL EXPERIENCE"
          title="Internship & Training"
          subtitle="Learning through practical experience."
        />

        <div className="experience-grid">
          <article className="experience-card reveal">
            <div className="experience-icon">{"</>"}</div>
            <span className="tag">PYTHON FULL STACK</span>
            <h3>Python Full Stack Training</h3>
            <h4>Pentagon Space</h4>
            <p>
              Learning Python full stack development, web technologies,
              database concepts and Generative AI fundamentals.
            </p>
          </article>

          <article className="experience-card reveal">
            <div className="experience-icon">{"{ }"}</div>
            <span className="tag">PYTHON DEVELOPMENT</span>
            <h3>Python Development</h3>
            <h4>Zaalima Development</h4>
            <p>
              Practical exposure to Python programming, development
              concepts and hands-on technical learning.
            </p>
          </article>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <SectionTitle
          label="SELECTED WORK"
          title="My Projects"
          subtitle="Projects developed using practical technologies."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>
              <div className="project-image">
                <img src={`${IMG}${project.image}`} alt={project.title} loading="lazy" />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer"
                      className="project-btn github-btn">GitHub ↗</a>
                  ) : (
                    <span className="project-btn disabled-btn">GitHub link pending</span>
                  )}

                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer"
                      className="project-btn demo-btn">Live Demo ↗</a>
                  ) : (
                    <span className="project-btn disabled-btn">Demo link pending</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section achievement-section" id="achievements">
        <SectionTitle
          label="MY MILESTONES"
          title="Achievements"
          subtitle="Highlights from my academic and professional journey."
        />

        <div className="achievement-grid">
          <article className="achievement-card reveal">
            <img src={`${IMG}placement-achievement.png`} alt="Placement achievement" loading="lazy" />
            <div className="achievement-info">
              <h3>Placement Achievement</h3>
              <p>A memorable professional milestone.</p>
            </div>
          </article>
          <article className="achievement-card reveal">
            <img src={`${IMG}university-campus.png`} alt="University experience" loading="lazy" />
            <div className="achievement-info">
              <h3>University Journey</h3>
              <p>Memories and experiences from university.</p>
            </div>
          </article>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="section certificate-section" id="certificates">
        <SectionTitle
          label="COURSES & LEARNING"
          title="My Certificates"
          subtitle="Training, learning and achievement records."
        />

        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card reveal" key={certificate.image}>
              <button
                className="certificate-preview"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`View ${certificate.title}`}
              >
                <img src={`${IMG}${certificate.image}`} alt={certificate.title} loading="lazy" />
                <span>View Certificate ↗</span>
              </button>
              <div className="certificate-info">
                <h3>{certificate.title}</h3>
                <p>{certificate.organization}</p>
                <a
                  className="download-btn"
                  href={`${IMG}${certificate.image}`}
                  download={certificate.image}
                >
                  ↓ Download PNG
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATE MODAL */}
      {selectedCertificate && (
        <div className="modal" onClick={() => setSelectedCertificate(null)}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCertificate(null)}>
              ✕
            </button>
            <img
              src={`${IMG}${selectedCertificate.image}`}
              alt={selectedCertificate.title}
            />
            <h3>{selectedCertificate.title}</h3>
            <p>{selectedCertificate.organization}</p>
            <a
              href={`${IMG}${selectedCertificate.image}`}
              download={selectedCertificate.image}
              className="btn pink-btn"
            >
              Download PNG
            </a>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <SectionTitle
          label="LET'S CONNECT"
          title="Contact Me"
          subtitle="Have an opportunity or project in mind?"
        />

        <div className="contact-card reveal">
          <span className="contact-icon">✉</span>
          <h3>Let's work together!</h3>
          <p>
            I am interested in entry-level software development
            opportunities and meaningful projects.
          </p>
          <a href="mailto:kannajyothisivaprasad@gmail.com" className="btn pink-btn">
            Send Me an Email
          </a>
          <div className="contact-links">
            <a href="tel:7095877377" target="_blank" rel="noreferrer">Mobile No ↗</a>
            <a href="https://www.linkedin.com/in/jyothi-siva-prasad-kanna-00126b251" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/kannajyothisivaprasad-lab" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="footer-logo">KANNA JYOTHI SIVA PRASAD<span>.</span></a>
        <p>Designed and developed by Jyothi Siva Prasad Kanna</p>
        <p>© {new Date().getFullYear()} All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
