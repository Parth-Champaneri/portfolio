import React from 'react';
import config from './config.json';
import Banner from './components/Banner';
import ProfileHeader from './components/ProfileHeader';
import ProjectCard from './components/ProjectCard';
import ExperienceCard from './components/ExperienceCard';
import EducationCard from './components/EducationCard';
import SkillsSection from './components/SkillsSection';
import './App.css';

function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  );
}

function App() {
  const { banner, profile, contact, projects, experience, education, skills } = config;

  return (
    <div className="portfolio">
      <Banner banner={banner} />
      <main className="container">
        <ProfileHeader profile={profile} contact={contact} />

        {projects && projects.length > 0 && (
          <Section title="Projects">
            {projects.map((project, i) => (
              <ProjectCard key={i} project={project} />
            ))}
          </Section>
        )}

        {experience && experience.length > 0 && (
          <Section title="Experience">
            {experience.map((exp, i) => (
              <ExperienceCard key={i} experience={exp} />
            ))}
          </Section>
        )}

        {education && education.length > 0 && (
          <Section title="Education">
            {education.map((edu, i) => (
              <EducationCard key={i} education={edu} />
            ))}
          </Section>
        )}

        {skills && skills.length > 0 && (
          <Section title="Skills">
            <SkillsSection skills={skills} />
          </Section>
        )}

        <footer className="footer">
          <p>Built with Portfolio Builder</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
