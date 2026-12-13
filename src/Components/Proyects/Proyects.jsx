import React from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { FEATURED_PROJECTS, UI_COPY } from '../../data/portfolioData';
import Styles from './proyects.module.css';

export default function Proyects({ lenguage }) {
  const copy = UI_COPY[lenguage].projects;

  return (
    <section id="projects" className="sectionBlock">
      <div className="sectionHeader">
        <p className="sectionEyebrow">{copy.eyebrow}</p>
        <h2 className="sectionTitle">{copy.title}</h2>
        <p className="sectionSubtitle">{copy.subtitle}</p>
      </div>

      <div className={Styles.grid}>
        {FEATURED_PROJECTS.map((project) => (
          <article key={project.id} className={`${Styles.card} ${Styles[project.accent]}`}>
            <div className={Styles.previewWrap}>
              <img
                src={project.image}
                alt={`${project.name} preview`}
                className={Styles.previewImg}
                loading="lazy"
              />
              <span className={Styles.statusBadge}>{project.status[lenguage]}</span>
            </div>

            <div className={Styles.body}>
              <div className={Styles.titleBlock}>
                <h3 className={Styles.projectName}>{project.name}</h3>
                <p className={Styles.tagline}>{project.tagline[lenguage]}</p>
              </div>

              <p className={Styles.description}>{project.description[lenguage]}</p>

              <ul className={Styles.highlights}>
                {project.highlights[lenguage].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className={Styles.stackList}>
                {project.stack.map((tech) => (
                  <span key={tech} className={Styles.techChip}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className={Styles.actions}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={Styles.liveBtn}
                  >
                    <span>{project.liveType === 'login' ? copy.loginBtn : copy.liveBtn}</span>
                    <FiExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={Styles.codeBtn}
                >
                  <FiGithub size={15} aria-hidden="true" />
                  <span>{copy.codeBtn}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
