import React, { useEffect, useState } from 'react';
import { FiMenu, FiX, FiGlobe } from 'react-icons/fi';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import Styles from './navbar.module.css';

const NAV_ITEMS = [
  { id: 'aboutMe', key: 'about' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'skills', key: 'skills' },
  { id: 'certificates', key: 'certificates' },
  { id: 'contact', key: 'contact' },
];

export default function Navbar({ lenguage, setLenguage }) {
  const [activeId, setActiveId] = useState('aboutMe');
  const [menuOpen, setMenuOpen] = useState(false);

  const navLabels = UI_COPY[lenguage].nav;

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'aboutMe';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLenguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <header className={Styles.header}>
      <div className={Styles.inner}>
        <a href="#aboutMe" className={Styles.brand} onClick={() => setMenuOpen(false)}>
          <span className={Styles.brandDot} aria-hidden="true" />
          <span className={Styles.brandName}>{PROFILE.name}</span>
          <span className={Styles.brandHandle}>{PROFILE.handle}</span>
        </a>

        <nav className={Styles.desktopNav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${Styles.navLink} ${activeId === item.id ? Styles.active : ''}`}
            >
              {navLabels[item.key]}
            </a>
          ))}
        </nav>

        <div className={Styles.actions}>
          <button
            type="button"
            className={Styles.langButton}
            onClick={toggleLanguage}
            aria-label={lenguage === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            <FiGlobe aria-hidden="true" />
            <span>{lenguage.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className={Styles.menuToggle}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={Styles.mobileNav} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${Styles.mobileLink} ${activeId === item.id ? Styles.mobileActive : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {navLabels[item.key]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
