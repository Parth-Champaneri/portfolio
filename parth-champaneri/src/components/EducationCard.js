import React from 'react';

export default function EducationCard({ education }) {
  return (
    <div className="card education-card">
      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{education.degree}</h3>
          <span className="card-date">{education.period}</span>
        </div>
        <p className="card-company">{education.institution}</p>
        {education.details && <p className="card-summary">{education.details}</p>}
      </div>
    </div>
  );
}
