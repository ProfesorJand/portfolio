import React from 'react';
import { FiDownload, FiArrowDownRight, FiMapPin } from 'react-icons/fi';
import ImgJorge from '../../Images/Foto_cuadrada_Jorge.jpg';
import SocialMedia from '../SocialMedia/SocialMedia.jsx';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import Styles from './perfil.module.css';

export default function Perfil({ lenguage }) {
  const copy = UI_COPY[lenguage].hero;
  const publicUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const pathPDFEspanol = `${publicUrl}${PROFILE.cvFiles.es}`;
  const pathPDFEnglish = `${publicUrl}${PROFILE.cvFiles.en}`;

  return (
    <section id="aboutMe" className={Styles.heroSection}>
      <div className={Styles.heroCard}>
        <div className={Styles.topAccentBar} aria-hidden="true" />

        <div className={Styles.heroGrid}>
          <div className={Styles.heroLeft}>
            <div className={Styles.statusPill}>
              <span className={Styles.statusDot} aria-hidden="true" />
              <span>{copy.badge}</span>
            </div>

            <div className={Styles.nameRow}>
              <h1 className={Styles.name}>{PROFILE.name}</h1>
              <span className={Styles.handle}>{PROFILE.handle}</span>
            </div>

            <div className={Styles.roleLine}>
              <span className={Styles.roleTitle}>{copy.role}</span>
              <span className={Styles.roleSep}>·</span>
              <span className={Styles.stackMono}>{copy.stackLine}</span>
            </div>

            <p className={Styles.headline}>{copy.headline}</p>
            <p className={Styles.summary}>{copy.summary}</p>

            <div className={Styles.locationRow}>
              <FiMapPin aria-hidden="true" />
              <span>{PROFILE.location[lenguage]}</span>
            </div>

            <div className={Styles.ctaRow}>
              <a href="#projects" className={Styles.btnPrimary}>
                <span>{copy.viewProjects}</span>
                <FiArrowDownRight aria-hidden="true" />
              </a>

              <a
                href={pathPDFEspanol}
                download="Jorge_Andrade_CV_Espanol.pdf"
                className={Styles.btnSecondary}
              >
                <FiDownload aria-hidden="true" />
                <span>{copy.downloadEs}</span>
              </a>

              <a
                href={pathPDFEnglish}
                download="Jorge_Andrade_CV_English.pdf"
                className={Styles.btnSecondary}
              >
                <FiDownload aria-hidden="true" />
                <span>{copy.downloadEn}</span>
              </a>
            </div>

            <div className={Styles.socialRow}>
              <SocialMedia />
            </div>
          </div>

          <div className={Styles.heroRight}>
            <div className={Styles.portraitFrame}>
              <img
                src={ImgJorge}
                alt="Jorge Luis Andrade Yustiz"
                className={Styles.portraitImg}
              />
            </div>
          </div>
        </div>

        <div className={Styles.metricsGrid}>
          {copy.metrics.map((metric) => (
            <div key={metric.label} className={Styles.metricCard}>
              <span className={Styles.metricValue}>{metric.value}</span>
              <span className={Styles.metricLabel}>{metric.label}</span>
              <span className={Styles.metricSub}>{metric.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
