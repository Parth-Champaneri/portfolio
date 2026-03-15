import React, { useState } from 'react';

export default function ExperienceCard({ experience }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`card experience-card ${expanded ? 'expanded' : ''}`}>
      <div className="card-body">
        <div className="card-header" onClick={() => setExpanded(!expanded)}>
          <div className="card-title-row">
            <h3 className="card-title">{experience.role}</h3>
            <span className="card-date">{experience.period}</span>
          </div>
          <p className="card-company">{experience.company}</p>
          <p className="card-summary">{experience.summary}</p>
          {experience.tags && (
            <div className="tags">
              {experience.tags.map((tag) => (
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
              {experience.description.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
