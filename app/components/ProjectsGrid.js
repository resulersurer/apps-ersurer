'use client';

import { getIconPath } from '@/lib/icons';

export default function ProjectsGrid({ projects }) {
  return (
    <section className="section projects-section">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const iconBg = `color-mix(in srgb, ${project.color} 15%, transparent)`;
  const iconBorder = `color-mix(in srgb, ${project.color} 30%, transparent)`;

  function handleClick(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      left:${e.clientX - rect.left - size / 2}px;
      top:${e.clientY - rect.top - size / 2}px;
      background:radial-gradient(circle,rgba(255,255,255,0.1) 0%,transparent 70%);
      border-radius:50%;transform:scale(0);
      animation:rippleAnim 0.6s ease-out forwards;
      pointer-events:none;z-index:0;
    `;
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
      id={`project-${project.id}`}
      onClick={handleClick}
    >
      {/* Top row: icon + tag */}
      <div className="project-card__top">
        <div
          className="project-card__icon"
          style={{ background: iconBg, border: `1px solid ${iconBorder}`, color: project.color }}
        >
          {getIconPath(project.icon)}
        </div>
        <span
          className="project-card__tag"
          style={{ background: `color-mix(in srgb, ${project.tagColor} 12%, transparent)`, color: project.tagColor, borderColor: `color-mix(in srgb, ${project.tagColor} 30%, transparent)` }}
        >
          {project.tag}
        </span>
      </div>

      {/* Body */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__client">{project.client}</p>
        <p className="project-card__desc">{project.desc}</p>
      </div>

      {/* Footer */}
      <div className="project-card__footer">
        <span className="project-card__url">{project.urlLabel}</span>
        <span className="project-card__arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </span>
      </div>
    </a>
  );
}
