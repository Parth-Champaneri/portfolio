import React from 'react';

export default function SkillsSection({ skills }) {
  if (!skills || skills.length === 0) return null;

  return (
    <div className="skills-grid">
      {skills.map((group) => (
        <div key={group.category} className="skill-group">
          <h4 className="skill-category">{group.category}</h4>
          <div className="skill-items">
            {group.items.map((item) => (
              <span key={item} className="skill-chip">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
