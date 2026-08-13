import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, MessageSquare, CheckCircle2 } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Let's Build Something.</h2>
          <p className="section-subtitle">
            Have an idea, project, or problem worth solving? Let’s connect and explore what we can build.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Links */}
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              Direct Channels
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Feel free to reach out via email or connect with me on GitHub and LinkedIn.
            </p>

            <div className="contact-info-list">
              <a href="mailto:hatinyash@gmail.com" className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">hatinyash@gmail.com</div>
                </div>
              </a>

              <a
                href="https://github.com/Atinyashgh"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon-wrapper">
                  <Github size={22} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">github.com/Atinyashgh</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/atin-yash-aa03b6392/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon-wrapper">
                  <Linkedin size={22} />
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">atin-yash-aa03b6392</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Send a Message
            </h3>

            {submitted && (
              <div className="form-toast">
                <CheckCircle2 size={20} />
                <span>Thanks! Backend integration coming soon.</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Your Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. alex@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Tell me about your idea or project..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
