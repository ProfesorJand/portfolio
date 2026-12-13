import React, { useState, useEffect } from 'react';
import { FiX, FiMaximize2 } from 'react-icons/fi';
import imgNoAvailable from '../../Images/no-image-available.jpg';
import { CERTIFICATES, UI_COPY } from '../../data/portfolioData';
import Styles from './certificates.module.css';

export default function Certificates({ lenguage }) {
  const [selected, setSelected] = useState(null);
  const copy = UI_COPY[lenguage].certificates;
  const publicUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="certificates" className="sectionBlock">
      <div className="sectionHeader">
        <p className="sectionEyebrow">{copy.eyebrow}</p>
        <h2 className="sectionTitle">{copy.title}</h2>
        <p className="sectionSubtitle">{copy.subtitle}</p>
      </div>

      <div className={Styles.grid}>
        {CERTIFICATES.map((cert) => {
          const src = `${publicUrl}${cert.img}`;
          return (
            <button
              key={cert.name}
              type="button"
              className={Styles.card}
              onClick={() => setSelected({ ...cert, src })}
            >
              <div className={Styles.thumbWrap}>
                <img
                  src={src}
                  alt={cert.name}
                  className={Styles.thumb}
                  loading="lazy"
                  onError={({ currentTarget }) => {
                    currentTarget.onerror = null;
                    currentTarget.src = imgNoAvailable;
                  }}
                />
                <span className={Styles.zoomBadge} aria-hidden="true">
                  <FiMaximize2 size={14} />
                </span>
              </div>
              <span className={Styles.caption}>{cert.name}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className={Styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <div className={Styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={Styles.modalHeader}>
              <span>{selected.name}</span>
              <button
                type="button"
                className={Styles.closeBtn}
                onClick={() => setSelected(null)}
                aria-label={copy.close}
              >
                <FiX size={20} />
              </button>
            </div>
            <img
              src={selected.src}
              alt={selected.name}
              className={Styles.modalImg}
            />
          </div>
        </div>
      )}
    </section>
  );
}
