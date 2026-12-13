import React from 'react';
import Perfil from '../Perfil/Perfil.jsx';
import Proyects from '../Proyects/Proyects.jsx';
import Experience from '../Experience/Experience.jsx';
import Skills from '../Skills/Skills.jsx';
import Certificates from '../Certificates/Certificates.jsx';
import Contact from '../Contact/Contact.jsx';
import './home.css';

export default function Home({ lenguage }) {
  return (
    <div className="home-wrapper">
      <Perfil lenguage={lenguage} />
      <Proyects lenguage={lenguage} />
      <Experience lenguage={lenguage} />
      <Skills lenguage={lenguage} />
      <Certificates lenguage={lenguage} />
      <Contact lenguage={lenguage} />
    </div>
  );
}
