import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, ChevronDown, Menu, X, Star, Zap, Database, Brain } from 'lucide-react';
import profilePhoto from "./assets/jaaseem.jpg";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const sections = ['hero', 'projects', 'experience', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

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
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="portfolio">
      {/* Animated background particles */}
      <div className="bg-particles">
        <div 
          className="particle particle-1"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">M.Y. Jaaseem Ahamed</div>
            
            <div className="nav-links desktop-nav">
              {['hero', 'projects', 'experience', 'about', 'contact'].map((item) => (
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
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-nav-links">
              {['hero', 'projects', 'experience', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="mobile-nav-link"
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
                <div className="profile-ring-large">
                  <div className="profile-inner-large">
                    {/* Replace the src below with your actual profile image */}
                    <img 
                      src={profilePhoto} 
                      alt="Jaaseem Ahamed" 
                      className="profile-photo"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="hero-greeting">Hi, I'm</span>
                <span className="hero-name">Jaaseem Ahamed M.Y.</span>
              </h1>
              
              <div className="role-badges">
                {[
                  { icon: Code, text: 'Developer' },
                  { icon: Zap, text: 'Problem Solver' },
                  { icon: Database, text: 'Data Analyst' },
                  { icon: Brain, text: 'AI Engineer' }
                ].map((item, index) => (
                  <div key={index} className="role-badge">
                    <item.icon size={20} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
              
              <p className="hero-description">
                Passionate AI & Data Science student turning intelligent systems into real-world solutions. 
                Specializing in machine learning, data-driven insights, and innovative web applications.
              </p>
              
              <div className="hero-actions">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="cta-button"
                >
                  View My Work
                  <ChevronDown size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <ChevronDown size={32} />
          </div>
        </div>
      </section>


{/* Projects Section */}
<section id="projects" className="projects-section">
  <div className="container">
    <h2 className="section-title">Featured Projects</h2>

    <div className="projects-grid">

      {/* Project 1: Resort Booking */}
      <div className="project-card">
        <div className="project-layout">
          <div className="project-content">
            <h3 className="project-title">
              A Responsive Booking Website For Resorts
            </h3>
            <p className="project-description">
              A full-stack room booking platform for Chennai Grand Residency resort in Kodaikanal. 
              Features real-time data handling, smooth UI/UX, and an integrated  telegram chatbot assistant 
              for enhanced customer interaction to book rooms and streamlined reservations.
            </p>

            {/* Tech Stack */}
            <div className="tech-stack">
              {['HTML', 'CSS', 'JavaScript', 'React', 'Vite'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>

            {/* Links */}
            <div className="project-links">
              <a
                href="https://chennai-grands.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link primary"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Project 2: Footwear E-Commerce */}
      <div className="project-card">
        <div className="project-layout">
          <div className="project-content">
            <h3 className="project-title">Footwear E-Commerce Website</h3>
            <p className="project-description">
              A modern footwear e-commerce website with product listing, cart system, and responsive design. 
              Built using React, Node.js. This model uses the telegram chatbot to make store the datas of the users and deployed on Vercel.
            </p>

            <div className="tech-stack">
              {['React', 'Node.js', 'CSS', 'MongoDB', 'Vercel'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a href="https://zam-zam-enterprice-5i5h.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link primary">
                <ExternalLink size={16} />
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
            <h3 className="project-title">Sentiment Analysis App</h3>
            <p className="project-description">
              A machine learning-powered web application that classifies movie reviews as positive or negative, built using TensorFlow, Flask, and a React frontend for smooth and responsive user interaction.

🚀 Key Features

*Deep Learning Model (TensorFlow):
Trained on a sentiment analysis dataset to understand and classify movie reviews with high accuracy.

*Accuracy Evaluation:
The app implements various machine learning algorithms and calculates accuracy metrics to evaluate model performance on the dataset.

*Custom Dataset Upload:
Users can upload their own dataset to retrain or test the model with new data for flexible experimentation.

Three Modes:

🗣️ Interactive Mode:
Users can directly enter a movie review, and the system will analyze it using the trained model and database to predict whether the sentiment is positive or negative.

🧪 Demo Mode:
Uses a preloaded demo dataset to showcase the model's sentiment predictions and provide a summary of overall sentiments in the dataset.

⚡ Quick Analysis Mode:
Allows users to provide a direct dataset path for instant analysis without manual upload or setup.
            </p>

            <div className="tech-stack">
              {['Python', 'Flask', 'TensorFlow', 'React'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>

          <div className="experience-grid">
            <article className="experience-card">
              <div className="experience-header">
                <div>
                  <h3 className="experience-role">Software Developer Intern</h3>
                  <p className="experience-company">Nalla Tech Solutions</p>
                </div>
                <span className="experience-duration">1 Month</span>
              </div>
              <ul className="experience-list">
                <li>Contributed to both frontend and backend development across web application tasks.</li>
                <li>Built and styled responsive pages for desktop, tablet, and mobile screen sizes.</li>
                <li>Worked across user interfaces and backend functionality throughout the full-stack development workflow.</li>
              </ul>
            </article>

            <article className="experience-card">
              <div className="experience-header">
                <div>
                  <h3 className="experience-role">Junior Data Analyst</h3>
                  <p className="experience-company">Industrial Design and Animations</p>
                </div>
                <span className="experience-duration">Sep 2025 - Oct 2025</span>
              </div>
              <ul className="experience-list">
                <li>Cleaned and standardized 10,000+ records using Pandas, reducing data inconsistencies by approximately 30%.</li>
                <li>Created 3+ interactive Power BI dashboards and visualizations to communicate operational insights.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          
          <div className="about-grid">
            <div className="about-content">
              <p className="about-text">
                I'm Jaseem Ahamed, an Artificial Intelligence and Data Science student passionate about 
                turning data and intelligent systems into real-world solutions. My interests span machine 
                learning, deep learning, forecasting, data-driven decision-making, and AI-powered applications.
              </p>
              <p className="about-text">
                I build projects that apply these concepts in practice, including custom hotel booking 
                websites, e-commerce platforms, and AI-driven automation tools. I bridge the gap between 
                research and everyday problem-solving through data visualization and interactive applications.
              </p>
            </div>
            
            <div className="skills-card">
              <h3 className="skills-title">Tech Stack</h3>
              <div className="skills-grid">
                {[
                  'JavaScript', 'HTML', 'CSS', 'Python', 
                  'Java', 'React', 'Node.js', 'AI/ML'
                ].map((skill) => (
                  <div key={skill} className="skill-item">
                    <div className="skill-dot"></div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-content">
            <h2 className="section-title">Let's Connect</h2>
            <p className="contact-description">
              Ready to collaborate or discuss exciting opportunities? I'd like to hear from you!
            </p>
            
            <div className="contact-links">
              <a
                href="mailto:jaseemahamed2004@gmail.com"
                className="contact-link primary"
              >
                <Mail size={20} />
                Email Me
              </a>
              <a
                href="https://github.com/jaaseemahamed"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link secondary"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link secondary"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>© {new Date().getFullYear()} Jaaseem Ahamed. Crafted with passion and code.</p>
          </div>
        </div>
      </footer>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
        }

        html {
          scroll-behavior: smooth;
        }

        .portfolio {
          min-height: 100vh;
          background: #0b1220;
          color: #f1f5f9;
          position: relative;
          overflow-x: hidden;
        }

        .bg-particles {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .particle {
          position: absolute;
          border-radius: 50%;
          filter: blur(50px);
        }

        .particle-1 {
          width: 384px;
          height: 384px;
          background: rgba(116, 151, 184, 0.06);
          transition: all 0.3s ease-out;
          animation: pulse 2s infinite;
        }

        .particle-2 {
          top: 25%;
          left: 25%;
          width: 256px;
          height: 256px;
          background: rgba(116, 151, 184, 0.035);
          animation: bounce 3s infinite;
        }

        .particle-3 {
          bottom: 25%;
          right: 25%;
          width: 320px;
          height: 320px;
          background: rgba(116, 151, 184, 0.035);
          animation: pulse 4s infinite;
        }

        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 50;
          background: rgba(11, 18, 32, 0.94);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
        }

        .logo {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 1.5px;
          font-family: Georgia, 'Times New Roman', serif;
          color: #a9c5df;
        }

        .desktop-nav {
          display: flex;
          gap: 32px;
        }

        .nav-link {
          background: none;
          border: none;
          color: white;
          font-size: 16px;
          cursor: pointer;
          padding: 8px 0;
          border-bottom: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #a9c5df;
          border-bottom-color: #7899b8;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        .mobile-menu {
          background: rgba(11, 18, 32, 0.98);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }

        .mobile-nav-links {
          padding: 16px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-nav-link {
          background: none;
          border: none;
          color: white;
          font-size: 16px;
          cursor: pointer;
          text-align: left;
          padding: 8px 0;
          transition: color 0.3s ease;
        }

        .mobile-nav-link:hover {
          color: #a9c5df;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Add these styles to your existing CSS */

.hero-section {
  padding: 96px 0 48px;
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: flex-start;
  position: relative;
  z-index: 1;
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
  width: 100%;
  margin-top: 24px;
}

@media (min-width: 1024px) {
  .hero-layout {
    grid-template-columns: 350px 1fr;
    gap: 64px;
  }
}

.hero-profile-left {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 0;
  transform: translateY(-20px);
}

.profile-image-container {
  position: relative;
}

.profile-ring-large {
  width: 320px;
  height: 400px;
  border-radius: 16px;
  background: #7899b8;
  padding: 4px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28);
}

.profile-inner-large {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: #111c2b;
  padding: 6px;
  overflow: hidden;
}

.profile-photo {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
  display: block;
}

.hero-content {
  text-align: center;
  max-width: 800px;
}

@media (min-width: 1024px) {
  .hero-content {
    text-align: left;
  }
}

@media (max-width: 768px) {
  .profile-ring-large {
    width: 260px;
    height: 320px;
  }

  .hero-layout {
    grid-template-columns: 1fr;
  }

  .hero-content {
    text-align: center;
  }
}
        .hero-content {
          text-align: center;
          max-width: 800px;
        }

        .profile-container {
          margin-bottom: 32px;
        }

        .profile-ring {
          width: 128px;
          height: 128px;
          margin: 0 auto 32px;
          border-radius: 50%;
          background: #7899b8;
          padding: 4px;
          animation: spin 8s linear infinite;
        }

        .profile-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #111c2b;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-text {
          font-size: 36px;
          font-weight: bold;
        }

        .hero-title {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-weight: 700;
          line-height: 1.08;
          margin-bottom: 24px;
        }

        .hero-greeting {
          font-size: clamp(42px, 5vw, 64px);
          font-family: Georgia, 'Times New Roman', serif;
          color: #e4edf5;
        }

        .hero-name {
          font-size: clamp(26px, 4.2vw, 58px);
          font-family: Georgia, 'Times New Roman', serif;
          font-weight: 700;
          letter-spacing: 1px;
          white-space: nowrap;
          color: #e4edf5;
        }

        .role-badges {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .role-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: 50px;
          background: rgba(20, 32, 47, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(148, 163, 184, 0.22);
          transition: all 0.3s ease;
          font-size: 18px;
        }

        .role-badge:hover {
          transform: scale(1.05);
          border-color: rgba(137, 172, 204, 0.55);
        }

        .role-badge svg {
          color: #a9c5df;
        }

        .hero-description {
          font-size: 20px;
          color: #d7e0ea;
          margin-bottom: 48px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 24px;
        }

        .cta-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 32px;
          background: #365d7e;
          border: none;
          border-radius: 50px;
          color: white;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.24);
        }

        .cta-button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
          background: #426d91;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          animation: bounce 2s infinite;
          color: #aebdcb;
        }

        .section-title {
          font-size: clamp(36px, 6vw, 60px);
          font-weight: bold;
          text-align: center;
          margin-bottom: 64px;
          color: #a9c5df;
        }

        .projects-section {
          padding: 80px 0;
          position: relative;
          z-index: 1;
        }

        .projects-grid {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .project-card {
          background: rgba(20, 32, 47, 0.88);
          backdrop-filter: blur(8px);
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(148, 163, 184, 0.22);
          transition: all 0.5s ease;
        }

        .project-card:hover {
          transform: scale(1.02);
          border-color: rgba(137, 172, 204, 0.55);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.2);
        }

        .project-layout {
          display: block;
        }

        @media (min-width: 768px) {
          .project-layout {
            display: block;
          }
        }


        .project-placeholder {
          width: 100%;
          height: 256px;
          background: #365d7e;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .project-placeholder::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.2);
        }

        .project-placeholder svg,
        .project-placeholder h3 {
          position: relative;
          z-index: 1;
        }

        .project-placeholder h3 {
          margin-top: 16px;
          font-size: 20px;
          font-weight: bold;
        }

        .project-content {
          flex: 1;
          padding: 32px;
        }

        .project-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 16px;
          transition: color 0.3s ease;
        }

        .project-card:hover .project-title {
          color: #a9c5df;
        }

        .project-description {
          color: #d7e0ea;
          margin-bottom: 24px;
          line-height: 1.7;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .tech-tag {
          padding: 6px 12px;
          font-size: 14px;
          background: rgba(37, 52, 68, 0.8);
          border-radius: 20px;
          color: #b6cee3;
          border: 1px solid rgba(100, 116, 139, 0.3);
        }

        .project-links {
          display: flex;
          gap: 16px;
        }

        .project-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .project-link.primary {
          background: #365d7e;
          color: white;
        }

        .project-link.primary:hover {
          background: #426d91;
        }

        .project-link.secondary {
          border: 1px solid #71869b;
          color: #e6edf4;
        }

        .project-link.secondary:hover {
          border-color: #91a5b8;
          background: rgba(113, 134, 155, 0.12);
        }

        .experience-section {
          padding: 80px 0;
          position: relative;
          z-index: 1;
        }

        .experience-grid {
          display: grid;
          gap: 24px;
        }

        .experience-card {
          background: rgba(20, 32, 47, 0.88);
          backdrop-filter: blur(8px);
          border-radius: 16px;
          padding: 32px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .experience-card:hover {
          transform: translateY(-4px);
          border-color: rgba(137, 172, 204, 0.55);
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
        }

        .experience-role {
          color: #a9c5df;
          font-size: 22px;
          margin: 0 0 6px;
        }

        .experience-company {
          color: #e6edf4;
          margin: 0;
          font-weight: 600;
        }

        .experience-duration {
          flex-shrink: 0;
          color: #d7e0ea;
          background: rgba(37, 52, 68, 0.8);
          border: 1px solid rgba(125, 145, 164, 0.42);
          border-radius: 20px;
          padding: 6px 12px;
          font-size: 13px;
        }

        .experience-list {
          margin: 0;
          padding-left: 20px;
          color: #d7e0ea;
          line-height: 1.7;
        }

        .experience-list li + li {
          margin-top: 8px;
        }

        .about-section {
          padding: 80px 0;
          position: relative;
          z-index: 1;
        }

        .about-grid {
          display: grid;
          gap: 48px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .about-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .about-text {
          font-size: 18px;
          color: #d7e0ea;
          line-height: 1.7;
        }

        .skills-card {
          background: rgba(20, 32, 47, 0.88);
          backdrop-filter: blur(8px);
          border-radius: 16px;
          padding: 32px;
          border: 1px solid rgba(148, 163, 184, 0.22);
        }

        .skills-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 24px;
          color: #a9c5df;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .skill-dot {
          width: 12px;
          height: 12px;
          background: #8ba9c4;
          border-radius: 50%;
        }

        .skill-item span {
          color: #d7e0ea;
        }

        .contact-section {
          padding: 80px 0;
          position: relative;
          z-index: 1;
        }

        .contact-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }

        .contact-description {
          font-size: 20px;
          color: #d7e0ea;
          margin-bottom: 48px;
        }

        .contact-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
        }

        .contact-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 32px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .contact-link.primary {
          background: #365d7e;
          color: white;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.24);
        }

        .contact-link.primary:hover {
         background: #426d91;
          transform: scale(1.05);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
        }

        .contact-link.secondary {
         background: #365d7e;
          border: 1px solid #71869b;
          color: #f1f5f9;
        }

        .contact-link.secondary:hover {
          border-color: #91a5b8;
          transform: scale(1.05);
        }

        .footer {
          padding: 32px 0;
          border-top: 1px solid rgba(148, 163, 184, 0.2);
          background: rgba(11, 18, 32, 0.9);
          backdrop-filter: blur(8px);
        }

        .footer-content {
          text-align: center;
          color: #b8c5d2;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-20px); }
          70% { transform: translateY(-10px); }
          90% { transform: translateY(-4px); }
        }

        @media (max-width: 768px) {
          .role-badges {
            flex-direction: column;
            align-items: center;
          }
          
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .project-links {
            flex-direction: column;
          }
          
          .contact-links {
            flex-direction: column;
            align-items: center;
          }
          
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    
    </div>
  );
};

export default Portfolio;