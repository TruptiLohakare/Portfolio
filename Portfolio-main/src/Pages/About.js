import React from 'react';
import Page from '../Components/Page';
import photo from '../Assets/photo.jpg';
import { RESUME } from '../data';

export default function About() {
  return (
    <Page id="about" title="About Me" kicker="Get to know me">
      <div className="row">
        <img src={photo} alt="Trupti Lohakare" />
        <div>
          <h4>I'm Trupti Lohakare, a Computer Engineering student</h4>
          <p className="gr">
            I'm a third-year B.Tech student at Marathwada Mitra Mandal's College of Engineering, Pune. I'm interested
            in software development and programming. I like learning new skills by building practical projects, solving
            problems and improving my technical knowledge.
          </p>
          <hr />
          <div className="facts">
            <span className="gr"><b>Name:</b> Trupti Lohakare</span>
            <span className="gr"><b>Location:</b> Pune</span>
          </div>
          <a className="btn" href={RESUME} download="Trupti_Lohakare_Resume.pdf">Download CV</a>
        </div>
      </div>
    </Page>
  );
}
