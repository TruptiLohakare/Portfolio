import React, { useState } from 'react';
import Page from '../Components/Page';
import { EMAIL, LINKEDIN, GITHUB, RESUME } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(msg + '\n\n' + name + '\n' + email)}`;

  return (
    <Page id="contact" title="Contact">
      <div className="contact">
        <div>
          <h3>Send a message</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <textarea rows="5" placeholder="Message" aria-label="Message" value={msg} onChange={(e) => setMsg(e.target.value)} />
            <a className="btn" href={mail}>Send Message</a>
          </form>
          <div className="conn">
            <h3>Connect on Social Media</h3>
            <div className="cg">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
              <a href={'mailto:' + EMAIL}>Email</a>
              <a href={RESUME} download="Trupti_Lohakare_Resume.pdf">Resume</a>
            </div>
            <p>{EMAIL}</p>
          </div>
        </div>
      </div>
    </Page>
  );
}
