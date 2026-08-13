import React from 'react';
import { GraduationsCap, Target, Compass } from './Icons';

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Compass size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">Driven by Curiosity & Code</h2>
          <p className="section-subtitle">
            Exploring the space where technology, creativity, and real-world problem-solving meet.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Biography */}
          <div className="about-bio">
            <p>
              I’m <strong>Atin Yash</strong> — a CSE core student who likes turning “What if?” into “Let’s build it.”
            </p>
            <p>
              Currently pursuing my <strong>2nd year of B.Tech in Computer Science and Engineering</strong> at 
              <strong> SRMIST, Ramapuram</strong>, I’m exploring the space where technology, creativity, and problem-solving meet.
            </p>
            <p>
              I enjoy experimenting with AI, building projects, breaking down complex ideas, and finding unconventional ways 
              to solve real-world problems. From a rough idea on paper to something that actually works, the building process is what excites me most.
            </p>
            <p>
              I’m still learning, still experimenting, and still asking <em>“Can this be done better?”</em>
            </p>
            <p style={{ fontWeight: 600, color: 'var(--accent-color)' }}>
              Currently building skills. Constantly building ideas.
            </p>
          </div>

          {/* Right Column: Education & Focus Cards */}
          <div className="about-cards-column">
            {/* Education Card */}
            <div className="info-card">
              <div className="info-card-header">
                <GraduationsCap size={22} className="info-card-icon" />
                <h3 className="info-card-title">Education</h3>
              </div>
              <div className="education-degree">B.Tech — Computer Science and Engineering</div>
              <div className="education-institution">
                SRM Institute of Science and Technology (SRMIST), Ramapuram
              </div>
              <span className="education-badge">2nd Year Student</span>
            </div>

            {/* Current Focus Card */}
            <div className="info-card">
              <div className="info-card-header">
                <Target size={22} className="info-card-icon" />
                <h3 className="info-card-title">Current Focus Areas</h3>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                Active domains of study and practical project building:
              </p>
              <div className="focus-pills">
                <span className="focus-pill">AI & ML</span>
                <span className="focus-pill">Software Development</span>
                <span className="focus-pill">Web Development</span>
                <span className="focus-pill">Data & Problem Solving</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
