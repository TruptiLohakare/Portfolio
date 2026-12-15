import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Social from '../Components/Social';
import photo from '../Assets/photo.jpg';
import { RESUME } from '../data';

export default function Home() {
  return (
    <div id="home" className="view">
      <Navbar />
      <div className="hero">
        <div>
          <h1>Trupti Lohakare</h1>
          <h4>Welcome to my portfolio</h4>
          <div className="cta">
            <Link className="btn" to="/projects">View My Projects</Link>
            <a className="btn o" href={RESUME} download="Trupti_Lohakare_Resume.pdf">Download Resume</a>
          </div>
        </div>
        <div className="ph">
          <img src={photo} width="380" height="380" alt="Trupti Lohakare" />
          <Social />
        </div>
      </div>
    </div>
  );
}
