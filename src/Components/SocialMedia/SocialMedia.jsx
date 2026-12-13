import React from 'react';
import { BsGithub, BsLinkedin, BsYoutube } from 'react-icons/bs';
import { FiMail } from 'react-icons/fi';
import { PROFILE } from '../../data/portfolioData';
import Styles from './socialMedia.module.css';

export default function SocialMedia() {
  return (
    <div className={Styles.container}>
      <a
        href={PROFILE.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className={Styles.iconBtn}
        aria-label="GitHub"
        title="GitHub"
      >
        <BsGithub size={19} />
        <span>GitHub</span>
      </a>
      <a
        href={PROFILE.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={Styles.iconBtn}
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <BsLinkedin size={19} />
        <span>LinkedIn</span>
      </a>
      <a
        href={PROFILE.links.email}
        className={Styles.iconBtn}
        aria-label="Email"
        title={PROFILE.email}
      >
        <FiMail size={19} />
        <span>Email</span>
      </a>
      <a
        href={PROFILE.links.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className={Styles.iconBtn}
        aria-label="YouTube"
        title="YouTube"
      >
        <BsYoutube size={19} />
        <span>YouTube</span>
      </a>
    </div>
  );
}
