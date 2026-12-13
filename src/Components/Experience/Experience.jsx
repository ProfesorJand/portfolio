import React from 'react';
import { FiBriefcase, FiBookOpen, FiGlobe } from 'react-icons/fi';
import { EXPERIENCE, EDUCATION, UI_COPY } from '../../data/portfolioData';
import Styles from './experience.module.css';

export default function Experience({ lenguage }) {
  const copy = UI_COPY[lenguage].experience;

  return (
    <section id="experience" className="sectionBlock">
      <div className="sectionHeader">
        <p className="sectionEyebrow">{copy.eyebrow}</p>
        <h2 className="sectionTitle">{copy.title}</h2>
      </div>

      <div className={Styles.layout}>
        <div className={Styles.timeline}>
          {EXPERIENCE.map((item) => (
            <article key={item.id} className={Styles.expCard}>
              <div className={Styles.expHeader}>
                <div>
                  <h3 className={Styles.role}>{item.role[lenguage]}</h3>
                  <div className={Styles.company}>
                    <FiBriefcase size={14} aria-hidden="true" />
                    <span>{item.company}</span>
                  </div>
                </div>
                <span className={Styles.period}>{item.period[lenguage]}</span>
              </div>

              <ul className={Styles.bullets}>
                {item.bullets[lenguage].map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <aside className={Styles.sidebar}>
          <div className={Styles.sideCard}>
            <div className={Styles.sideHeader}>
              <FiBookOpen size={17} aria-hidden="true" />
              <h3>{copy.educationTitle}</h3>
            </div>
            <div className={Styles.eduList}>
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className={Styles.eduItem}>
                  <h4>{edu.degree[lenguage]}</h4>
                  <p className={Styles.eduInst}>{edu.institution}</p>
                  <p className={Styles.eduMeta}>{edu.details[lenguage]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={Styles.sideCard}>
            <div className={Styles.sideHeader}>
              <FiGlobe size={17} aria-hidden="true" />
              <h3>{copy.languagesTitle}</h3>
            </div>
            <div className={Styles.langList}>
              {copy.languages.map((lang) => (
                <div key={lang.name} className={Styles.langRow}>
                  <span className={Styles.langName}>{lang.name}</span>
                  <span className={Styles.langLevel}>{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
