import React, { useEffect, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FiMail, FiCopy, FiCheck, FiSend, FiMapPin, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import Styles from './contact.module.css';

const YOUR_SERVICE_ID = import.meta.env.REACT_APP_SERVICE_ID_SENDEMAIL;
const YOUR_TEMPLATE_ID = import.meta.env.REACT_APP_TEMPLATE_ID_SENDEMAIL;
const YOUR_PUBLIC_KEY = import.meta.env.REACT_APP_PUBLIC_KEY_SENDEMAIL;

export default function Contact({ lenguage }) {
  const copy = UI_COPY[lenguage].contact;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [cooldown, setCooldown] = useState(0);
  const [copied, setCopied] = useState(false);
  const form = useRef(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending || cooldown > 0) return;
    setSending(true);

    emailjs
      .sendForm(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, form.current, YOUR_PUBLIC_KEY)
      .then(
        () => {
          setStatus('success');
          setFullName('');
          setEmail('');
          setSubject('');
          setEmailMessage('');
          setCooldown(45);
        },
        () => {
          setStatus('error');
          setCooldown(15);
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section id="contact" className="sectionBlock">
      <div className="sectionHeader">
        <p className="sectionEyebrow">{copy.eyebrow}</p>
        <h2 className="sectionTitle">{copy.title}</h2>
        <p className="sectionSubtitle">{copy.subtitle}</p>
      </div>

      <div className={Styles.grid}>
        <div className={Styles.infoCard}>
          <h3 className={Styles.infoTitle}>{copy.directTitle}</h3>

          <div className={Styles.emailBox}>
            <div className={Styles.emailMeta}>
              <FiMail size={18} aria-hidden="true" />
              <a href={PROFILE.links.email}>{PROFILE.email}</a>
            </div>
            <button
              type="button"
              className={Styles.copyBtn}
              onClick={handleCopyEmail}
            >
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
              <span>{copied ? copy.copied : copy.copyEmail}</span>
            </button>
          </div>

          <div className={Styles.directLinks}>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={Styles.channelLink}
            >
              <BsLinkedin size={18} aria-hidden="true" />
              <div>
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/profesorjand</span>
              </div>
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={Styles.channelLink}
            >
              <BsGithub size={18} aria-hidden="true" />
              <div>
                <strong>GitHub</strong>
                <span>github.com/ProfesorJand</span>
              </div>
            </a>
          </div>

          <div className={Styles.locationBadge}>
            <FiMapPin size={15} aria-hidden="true" />
            <span>{PROFILE.location[lenguage]}</span>
          </div>
        </div>

        <div className={Styles.formCard}>
          {cooldown > 0 && status ? (
            <div className={Styles.feedbackBox}>
              {status === 'success' ? (
                <FiCheckCircle size={36} className={Styles.iconSuccess} />
              ) : (
                <FiAlertCircle size={36} className={Styles.iconError} />
              )}
              <h3>{status === 'success' ? copy.sentTitle : copy.errorTitle}</h3>
              <p>{status === 'success' ? copy.sentSubtitle : copy.errorSubtitle}</p>
              <span className={Styles.cooldownText}>
                {copy.waitPrefix} {cooldown} {copy.waitSuffix}
              </span>
            </div>
          ) : (
            <form ref={form} className={Styles.form} onSubmit={sendEmail}>
              <div className={Styles.fieldRow}>
                <label className={Styles.field}>
                  <span>{copy.nameLabel}</span>
                  <input
                    name="user_name"
                    type="text"
                    placeholder={copy.namePlaceholder}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </label>

                <label className={Styles.field}>
                  <span>{copy.emailLabel}</span>
                  <input
                    name="user_email"
                    type="email"
                    placeholder={copy.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
              </div>

              <label className={Styles.field}>
                <span>{copy.subjectLabel}</span>
                <input
                  name="user_subject"
                  type="text"
                  placeholder={copy.subjectPlaceholder}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  minLength={4}
                  required
                />
              </label>

              <label className={Styles.field}>
                <span>{copy.messageLabel}</span>
                <textarea
                  name="user_message"
                  rows={5}
                  placeholder={copy.messagePlaceholder}
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  required
                />
              </label>

              <button type="submit" className={Styles.submitBtn} disabled={sending}>
                <FiSend size={15} aria-hidden="true" />
                <span>{sending ? copy.sending : copy.submit}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
