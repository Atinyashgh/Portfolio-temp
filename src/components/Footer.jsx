import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-copy">
          © 2026 <strong>Atin Yash</strong>. All rights reserved. CSE Student & Developer.
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/Atinyashgh"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/atin-yash-aa03b6392/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title="LinkedIn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="mailto:hatinyash@gmail.com"
            className="social-link"
            title="Email Atin Yash"
            aria-label="Send Email"
          >
            <Mail size={20} />
          </a>

          <button
            onClick={scrollToTop}
            className="social-link"
            title="Back to top"
            aria-label="Scroll back to top"
            style={{ marginLeft: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1rem' }}
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
