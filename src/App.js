import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = [
    { name: 'JavaScript', icon: 'fa-brands fa-js', level: 95 },
    { name: 'React', icon: 'fa-brands fa-react', level: 90 },
    { name: 'Node.js', icon: 'fa-brands fa-node', level: 85 },
    { name: 'Python', icon: 'fa-brands fa-python', level: 80 },
    { name: 'CSS/Sass', icon: 'fa-brands fa-sass', level: 92 },
    { name: 'Git', icon: 'fa-brands fa-git-alt', level: 88 },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      icon: 'fa-solid fa-shopping-cart',
      tags: ['React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'AI Dashboard',
      description: 'Real-time analytics dashboard with ML predictions',
      icon: 'fa-solid fa-brain',
      tags: ['React', 'Python', 'TensorFlow'],
    },
    {
      title: 'Social Media App',
      description: 'Feature-rich social platform with real-time messaging',
      icon: 'fa-solid fa-users',
      tags: ['React Native', 'Firebase', 'Socket.io'],
    },
    {
      title: 'Portfolio CMS',
      description: 'Headless CMS for creative portfolios',
      icon: 'fa-solid fa-palette',
      tags: ['Next.js', 'GraphQL', 'Prisma'],
    },
  ];

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">Portfolio</span>
          </div>
          <ul className="nav-links">
            {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
              <li key={section}>
                <button
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                  onClick={() => scrollToSection(section)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}></div>
            ))}
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fa-solid fa-code"></i> Full Stack Developer
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">PrimeCoder Developer</span>
          </h1>
          <p className="hero-subtitle">
            Building digital experiences that <span className="typing-text">inspire</span>
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              <i className="fa-solid fa-folder-open"></i> View Work
            </button>
            <button className="btn btn-outline" onClick={() => scrollToSection('contact')}>
              <i className="fa-solid fa-paper-plane"></i> Contact Me
            </button>
          </div>
          <div className="hero-socials">
            <a href="#" className="social-link"><i className="fa-brands fa-github"></i></a>
            <a href="#" className="social-link"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#" className="social-link"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </section>
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Passionate About Creating <span className="gradient-text">Amazing</span> Things</h2>
          </div>
          <div className="about-content">
            <div className="about-image">
              <div className="image-wrapper">
                <div className="image-placeholder">
                  <i className="fa-solid fa-user"></i>
                </div>
                <div className="image-decoration"></div>
              </div>
            </div>
            <div className="about-text">
              <p className="about-description">
                I'm a creative full-stack developer with a passion for building innovative digital solutions.
                With over 3 years of experience in web development, I specialize in creating responsive,
                user-friendly applications that solve real-world problems.
              </p>
              <div className="about-stats">
                <div className="stat-card">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
              </div>
              <div className="about-features">
                <div className="feature">
                  <i className="fa-solid fa-lightbulb"></i>
                  <span>Creative Solutions</span>
                </div>
                <div className="feature">
                  <i className="fa-solid fa-rocket"></i>
                  <span>Fast Performance</span>
                </div>
                <div className="feature">
                  <i className="fa-solid fa-mobile-screen"></i>
                  <span>Responsive Design</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">My Skills</span>
            <h2 className="section-title">Technologies I <span className="gradient-text">Work With</span></h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="skill-icon">
                  <i className={skill.icon}></i>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <div className="skill-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${skill.level}%` }}></div>
                  </div>
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Portfolio</span>
            <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="project-icon">
                  <i className={project.icon}></i>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <i className="fa-solid fa-external-link-alt"></i> Live Demo
                  </a>
                  <a href="#" className="project-link">
                    <i className="fa-brands fa-github"></i> Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Get In Touch</span>
            <h2 className="section-title">Let's Work <span className="gradient-text">Together</span></h2>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>odilsherovobidjon@gmail.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+998 (90)-257-12-13</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Andijan, UZ</p>
                </div>
              </div>
              <div className="contact-socials">
                <a href="#" className="contact-social"><i className="fa-brands fa-github"></i></a>
                <a href="#" className="contact-social"><i className="fa-brands fa-linkedin"></i></a>
                <a href="#" className="contact-social"><i className="fa-brands fa-twitter"></i></a>
                <a href="#" className="contact-social"><i className="fa-brands fa-instagram"></i></a>
              </div>
            </div>
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
                <i className="fa-solid fa-user"></i>
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
                <i className="fa-solid fa-message"></i>
              </div>
              <button type="submit" className="btn btn-primary">
                <i className="fa-solid fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-text">Portfolio</span>
              <p>Crafting digital experiences with passion and precision.</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
                <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
                <li><a href="#skills" onClick={() => scrollToSection('skills')}>Skills</a></li>
                <li><a href="#projects" onClick={() => scrollToSection('projects')}>Projects</a></li>
              </ul>
            </div>
            <div className="footer-social">
              <h4>Follow Me</h4>
              <div className="footer-socials">
                <a href="#"><i className="fa-brands fa-github"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin"></i></a>
                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 PrimeCoder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
