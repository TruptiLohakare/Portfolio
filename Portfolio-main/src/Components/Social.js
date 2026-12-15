import React from 'react';
import { MdEmail } from 'react-icons/md';
import { IoLogoLinkedin, IoLogoGithub } from 'react-icons/io5';
import { EMAIL, LINKEDIN, GITHUB } from '../data';

export default function Social() {
  return (
    <div className="soc">
      <a href={'mailto:' + EMAIL} aria-label="Email"><MdEmail size={30} /></a>
      <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IoLogoLinkedin size={30} /></a>
      <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><IoLogoGithub size={30} /></a>
    </div>
  );
}
