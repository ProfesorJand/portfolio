import React from 'react';
import { SKILL_GROUPS, UI_COPY } from '../../data/portfolioData';
import Styles from './skills.module.css';

export default function Skills({ lenguage }) {
  const copy = UI_COPY[lenguage].skills;

  return (
    <section id="skills" className="sectionBlock">
      <div className="sectionHeader">
        <p className="sectionEyebrow">{copy.eyebrow}</p>
        <h2 className="sectionTitle">{copy.title}</h2>
        <p className="sectionSubtitle">{copy.subtitle}</p>
      </div>

      <div className={Styles.grid}>
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className={Styles.groupCard}>
            <h3 className={Styles.groupTitle}>{group.title[lenguage]}</h3>
            <div className={Styles.pillGrid}>
              {group.items.map((item) => (
                <span key={item} className={Styles.pill}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
