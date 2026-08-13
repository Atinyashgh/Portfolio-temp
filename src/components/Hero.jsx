import React from 'react';
import { ArrowRight, Mail, Sparkles } from './Icons';
import CodeWindow from './CodeWindow';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const elem = document.querySelector(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-greeting">
            <Sparkles size={16} />
            <span>Developer & AI Enthusiast</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span style={{ color: 'var(--accent-color)' }}>Atin Yash</span>.
          </h1>

          <div className="hero-subtitle">
            Computer Science Engineering Student
          </div>

          <div className="hero-tagline">
            “Turning “What if?” into “Let’s build it.””
          </div>

          <p className="hero-description">
            CSE student exploring AI, software development, problem-solving, and creative technology. 
            Passionate about turning rough ideas into functional, real-world solutions.
          </p>

          <div className="hero-ctas">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => handleScrollTo(e, '#projects')}
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => handleScrollTo(e, '#contact')}
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
