import React from 'react';
import { Github, ExternalLink } from './Icons';

export default function ProjectCard({ project }) {
  const { title, category, description, technologies, githubUrl, demoUrl } = project;

  return (
    <div className="project-card">
      <div>
        <div className="project-header">
          <h3 className="project-title">{title}</h3>
          <span className="project-badge">
            {category}
          </span>
        </div>

        <p className="project-description">{description}</p>

        <div className="project-tech-stack">
          {technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="project-actions">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Github size={16} />
            GitHub
          </a>
        ) : (
          <button
            disabled
            className="btn btn-disabled"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
            title="GitHub repository link coming soon"
          >
            <Github size={16} />
            Code Placeholder
          </button>
        )}

        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        ) : (
          <button
            disabled
            className="btn btn-disabled"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
            title="Demo link coming soon"
          >
            <ExternalLink size={16} />
            Demo Placeholder
          </button>
        )}
      </div>
    </div>
  );
}
