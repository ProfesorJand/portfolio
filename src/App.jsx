import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Home from './Components/Home/Home';
import { UI_COPY } from './data/portfolioData';
import './App.css';

function App() {
  const [lenguage, setLenguage] = useState('es');

  useEffect(() => {
    document.documentElement.lang = lenguage;
  }, [lenguage]);

  const footer = UI_COPY[lenguage].footer;

  return (
    <div className="appShell">
      <Navbar lenguage={lenguage} setLenguage={setLenguage} />
      <main className="mainContent">
        <Home lenguage={lenguage} />
      </main>
      <footer className="siteFooter">
        <div className="siteFooterInner">
          <div>{footer.builtWith}</div>
          <span>© {new Date().getFullYear()} @ProfesorJand · {footer.rights}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
