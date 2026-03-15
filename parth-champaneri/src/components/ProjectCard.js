import React, { useState } from 'react';

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`card project-card ${expanded ? 'expanded' : ''}`}>
      {project.image && !project.video && (
        <div className="card-media">
          <img src={project.image} alt={project.title} />
        </div>
      )}
      {project.video && (
        <div className="card-media">
          <video controls preload="metadata" poster={project.image || undefined}>
            <source src={project.video} type="video/mp4" />
          </video>
        </div>
      )}
      <div className="card-body">
        <div className="card-header" onClick={() => setExpanded(!expanded)}>
          <div className="card-title-row">
            <h3 className="card-title">{project.title}</h3>
            {project.date && <span className="card-date">{project.date}</span>}
          </div>
          <p className="card-summary">{project.summary}</p>
          {project.tags && (
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
          <button className="expand-btn" aria-label={expanded ? 'Collapse' : 'Expand'}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
        {expanded && (
          <div className="card-details">
            <div className="card-description">
              {project.description.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="card-link">
                View Project →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
