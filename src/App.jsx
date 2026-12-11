import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, ChevronDown, Menu, X, Zap, Database, Brain, Briefcase, GraduationCap, Award, MessageCircle, ZoomIn } from 'lucide-react';
import cert1 from './assets/IMG_20260723_153532_1.jpg.jpeg';
import cert2 from './assets/IMG_20260723_153544_1.jpg.jpeg';
import cert3 from './assets/Screenshot 2026-07-23 160929.png';
import cert4 from './assets/Screenshot 2026-07-23 161106.png';
import cert5 from './assets/Screenshot 2026-07-23 161128.png';


const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'certifications', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 120; // Adjusted for navbar offset

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 76; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const skillCategories = [
    {
      title: 'AI & Data Science',
      icon: Brain,
      skills: ['Machine Learning', 'NLP', 'OpenCV', 'Pandas', 'Power BI']
    },
    {
      title: 'Frontend & Backend',
      icon: Code,
      skills: ['React.js (Vite)', 'JavaScript', 'HTML & CSS', 'Flask']
    },
    {
      title: 'Core Tools',
      icon: Database,
      skills: ['Python', 'SQL', 'Git/GitHub', 'LLMs/Prompting']
    }
  ];

  return (
    <div className="portfolio">
      {/* Dynamic Background */}
      <div className="bg-grid"></div>
      <div className="bg-particles">
        <div
          className="particle particle-1"
          style={{
            left: mousePosition.x - 225,
            top: mousePosition.y - 225,
          }}
        />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo" onClick={() => scrollToSection('hero')}>
              <span className="logo-dot"></span>
              <span>M.Y. Jaaseem Ahamed</span>
            </div>

            <div className="nav-links desktop-nav">
              {['hero', 'about', 'experience', 'certifications', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`nav-link ${activeSection === item ? 'active' : ''}`}
                >
                  {item === 'hero' ? 'Home' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-nav-links">
              {['hero', 'about', 'experience', 'certifications', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`mobile-nav-link ${activeSection === item ? 'active' : ''}`}
                >
                  {item === 'hero' ? 'Home' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="hero-layout">
            {/* Left Profile Image */}
            <div className="hero-profile-left">
              <div className="profile-image-container">
                <div className="profile-glow" />
                <div className="profile-ring-large">
                  <div className="profile-inner-large" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'visible' }}>
                    <img
                      src="/ai-chip-profile.png"
                      alt="AI Chip Profile"
                      className="profile-chip-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: '0',
                        filter: 'brightness(1.1) saturate(1.2)',
                        display: 'block',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="hero-content">
              <span className="greeting">Hi, I'm</span>
              <h1 className="name">Jaaseem Ahamed M.Y.</h1>

              <div className="role-badges">
                {[
                  { icon: Code, text: 'Software Engineer' },
                  { icon: Brain, text: 'AI/ML Engineer' },
                  { icon: Database, text: 'Data Scientist' }
                ].map((item, index) => (
                  <div key={index} className="role-badge">
                    <item.icon size={14} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <p className="hero-description">
                AI & Data Science professional with a strong foundation in machine learning and full-stack development. I architect scalable applications and data-driven solutions to solve complex real-world problems.
              </p>

              <div className="hero-actions">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="cta-button"
                >
                  View My Work
                  <ChevronDown size={16} />
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button secondary"
                  style={{ background: 'transparent', border: '1px solid rgba(99, 102, 241, 0.5)', color: 'var(--text-primary)' }}
                >
                  Resume / CV
                </a>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Bridging the gap between theoretical research and analytical software engineering</p>

          <div className="about-grid">
            <div className="about-content">
              <p className="about-text">
                As an Artificial Intelligence and Data Science professional, I specialize in architecting intelligent systems and translating complex data into actionable insights. My technical expertise spans machine learning, natural language processing, and modern web technologies.
              </p>
              <p className="about-text">
                I have a proven track record of delivering end-to-end solutions—from developing AI-powered automation tools to engineering scalable full-stack applications. I am driven by the opportunity to leverage my analytical skills and software engineering background in a dynamic, high-impact environment.
              </p>
            </div>

            <div className="skills-card">
              {skillCategories.map((cat, index) => (
                <div key={index} className="skills-category-group">
                  <h3 className="skills-category-title">
                    <cat.icon size={16} />
                    {cat.title}
                  </h3>
                  <div className="skills-flex-wrap">
                    {cat.skills.map((skill) => (
                      <div key={skill} className="skill-tag-chip">
                        <div className="skill-tag-chip-dot" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <div className="container">
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">My professional journey, academic background, and certifications</p>
          
          <div className="experience-grid">
            {/* Experience Column */}
            <div className="timeline-column">
              <h3 className="timeline-header">
                <Briefcase size={20} style={{ color: 'var(--accent-secondary)' }} />
                Work Experience
              </h3>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <h4>Software Developer Intern</h4>
                  <p className="timeline-org">Nalla Tech Solutions</p>
                  <span className="timeline-date">1 Month</span>
                  <ul className="timeline-details">
                    <li>Contributed to frontend and backend development across web application tasks</li>
                    <li>Built and styled responsive pages for desktop, tablet, and mobile screen sizes</li>
                    <li>Worked across user interfaces and backend functionality throughout the full-stack development workflow</li>
                  </ul>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <h4>Junior Data Analyst</h4>
                  <p className="timeline-org">Industrial Design and Animations</p>
                  <span className="timeline-date">Sep 2025 – Oct 2025</span>
                  <ul className="timeline-details">
                    <li>Reduced data inconsistencies by ~30% across 10,000+ records by cleaning and standardizing datasets with Pandas</li>
                    <li>Built 3+ interactive Power BI dashboards tracking production output, quality metrics, and project timelines</li>
                    <li>Created data visualizations in Google Colab (Matplotlib/Seaborn) to communicate insights to stakeholders</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education & Certs Column */}
            <div className="timeline-column">
              <h3 className="timeline-header">
                <GraduationCap size={20} style={{ color: 'var(--accent-secondary)' }} />
                Education
              </h3>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <h4>B.Tech, Artificial Intelligence & Data Science</h4>
                  <p className="timeline-org">DMI College of Engineering, Chennai</p>
                  <span className="timeline-date">2022 – 2026</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <h4>Higher Secondary (HSC) & SSLC</h4>
                  <p className="timeline-org">Ebenezer Matriculation Higher Secondary School, Chennai</p>
                  <span className="timeline-date">HSC: 71.2% (2021) | SSLC: 90% (2019)</span>
                </div>
              </div>

              <h3 className="timeline-header mt-8">
                <Award size={20} style={{ color: 'var(--accent-secondary)' }} />
                Certifications
              </h3>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <ul className="timeline-details certs-list">
                    <li>Data Analysis & Visualization (Power BI)</li>
                    <li>Python Programming Certification — Kodacy</li>
                    <li>DevOps Technology Course (1 Month)</li>
                    <li>Java Programming Workshop (1 Month)</li>
                    <li>Blockchain Technology Course (1 Month)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="certifications-section">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Professional certifications and training programs I have completed</p>

          <div className="certs-gallery">
            {[
              {
                img: cert3,
                title: 'Certificate of Internship — Robotics',
                issuer: 'Kodacy × SPACE',
                date: 'February 27, 2024',
                color: '#f59e0b',
                type: 'Internship'
              },
              {
                img: cert1,
                title: 'Certificate of Training — DevOps',
                issuer: 'TATTI × DMI College of Engineering',
                date: 'May 12 – 17, 2025',
                color: '#6366f1',
                type: 'Certified'
              },
              {
                img: cert2,
                title: 'Certificate of Participation — Blockchain',
                issuer: 'HCLTech CareerShaper × CareerCraft Academy',
                date: 'Apr 23 – 29, 2025',
                color: '#06b6d4',
                type: 'Certified'
              },
              {
                img: cert5,
                title: 'Certificate of Completion — JavaScript',
                issuer: 'Kodacy',
                date: 'April 20, 2024',
                color: '#10b981',
                type: 'Certified'
              },
              {
                img: cert4,
                title: 'Certificate of Completion — Python',
                issuer: 'Kodacy',
                date: 'May 29, 2026',
                color: '#8b5cf6',
                type: 'Certified'
              }
            ].map((cert, i) => (
              <div key={i} className="cert-card" onClick={() => setLightboxImg(cert.img)}>
                <div className="cert-info">
                  <div className="cert-badge" style={{ background: `${cert.color}22`, border: `1px solid ${cert.color}55`, color: cert.color }}>
                    <Award size={13} />
                    {cert.type}
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <span className="cert-date">{cert.date}</span>
                  <span className="cert-tap-hint">
                    <ZoomIn size={12} /> Tap to view certificate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox-overlay" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}><X size={24} /></button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={lightboxImg} alt="Certificate" className="lightbox-img" />
          </div>
        </div>
      )}

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real-world applications and intelligent models built to solve practical challenges</p>

          <div className="projects-grid">
            {/* Project 1: Resort Booking */}
            <div className="project-card">
              <div className="project-layout">


                <div className="project-content">
                  <h3 className="project-title">
                    Grand Resort Booking Platform
                  </h3>
                  <p className="project-description">
                    A full-stack room booking platform for Chennai Grand Residency resort in Kodaikanal.
                    Features real-time data handling, smooth UI/UX, and an integrated Telegram chatbot assistant
                    for enhanced customer interaction to book rooms and streamlined reservations.
                  </p>

                  <div className="tech-stack">
                    {['HTML', 'CSS', 'JavaScript', 'React', 'Vite'].map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href="https://chennai-grands.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link primary"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 3: Sentiment Analysis App */}
            <div className="project-card">
              <div className="project-layout">

                <div className="project-content">
                  <h3 className="project-title">Sentiment Analysis Platform</h3>
                  <p className="project-description">
                    A machine learning-powered web application that classifies movie reviews as positive or negative. Built using TensorFlow, Flask, and React. It supports live text inputs, preloaded datasets for quick evaluation, and custom CSV uploads to evaluate new dataset accuracies.
                  </p>

                  <div className="tech-stack">
                    {['Python', 'Flask', 'TensorFlow', 'React'].map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project 4: Islamic Chatbot */}
            <div className="project-card">
              <div className="project-layout">

                <div className="project-content">
                  <h3 className="project-title">Qur'an & Hadith Search Assistant</h3>
                  <p className="project-description">
                    A search engine-based model designed to help users explore text references. Enables asking questions and outputs relevant chapters and lines with exact details. It features a bookmarking feature allowing users to pin favorite citations.
                  </p>

                  <div className="tech-stack">
                    {['Python', 'NLP', 'React', 'Datasets'].map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href="https://islamic-chatbot-7n4ihs1ss-jaaseems-projects.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link primary"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 5: Drowsiness Detector */}
            <div className="project-card">
              <div className="project-layout">


                <div className="project-content">
                  <h3 className="project-title">
                    Real-Time Drowsiness Detector
                  </h3>
                  <p className="project-description">
                    A real-time drowsiness detection web app built using React and Vite that monitors facial and eye movements through the webcam. The system detects signs of fatigue such as prolonged eye closure and alerts the user instantly, running client-side.
                  </p>

                  <div className="tech-stack">
                    {['React', 'Vite', 'JavaScript', 'Webcam API'].map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href="https://drowsiness-detection-phi.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link primary"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 6: Trendlytics (CSV Analyser & Visualizer) */}
            <div className="project-card">
              <div className="project-layout">


                <div className="project-content">
                  <h3 className="project-title">
                    Trendlytics - CSV Analyser & Visualizer
                  </h3>
                  <p className="project-description">
                    An elegant, browser-based data analytics platform designed to convert raw CSV files into interactive visual dashboards. Drag-and-drop any dataset to instantly compute descriptive statistics, filter records, and render rich charts (line, bar, scatter) for immediate insight extraction.
                  </p>

                  <div className="tech-stack">
                    {['React', 'Vite', 'PapaParse', 'Recharts', 'Tailwind CSS'].map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href="https://trendlytics-roan.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link primary"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-description">
            Interested in collaboration or custom ML developments? Feel free to reach out through any channel!
          </p>

          <div className="contact-grid">
            <a href="https://wa.me/918428742491" target="_blank" rel="noopener noreferrer" className="contact-card-link">
              <div className="contact-icon-wrapper">
                <MessageCircle size={20} />
              </div>
              <span className="contact-title">WhatsApp</span>
              <span className="contact-value">+91 8428742491</span>
            </a>

            <a href="mailto:jaseemahamed2004@gmail.com" className="contact-card-link">
              <div className="contact-icon-wrapper">
                <Mail size={20} />
              </div>
              <span className="contact-title">Email</span>
              <span className="contact-value">jaseemahamed2004@gmail.com</span>
            </a>

            <a
              href="https://github.com/jaaseemahamed"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
            >
              <div className="contact-icon-wrapper">
                <Github size={20} />
              </div>
              <span className="contact-title">GitHub</span>
              <span className="contact-value">github.com/jaaseemahamed</span>
            </a>

            <a
              href="https://www.linkedin.com/in/jaaseem-ahamed"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
            >
              <div className="contact-icon-wrapper">
                <Linkedin size={20} />
              </div>
              <span className="contact-title">LinkedIn</span>
              <span className="contact-value">JAASEEM AHAMED.M.Y</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>© {new Date().getFullYear()} Jaaseem Ahamed. Designed & coded for performance.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;