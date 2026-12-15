import React from 'react';
import { Link } from 'react-router-dom';

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['certificates', 'Certificates'], ['education', 'Education'], ['contact', 'Contact']];

export default function Navbar() {
  return (
    <nav>
      <Link className="logo" to="/" aria-label="Home">TL</Link>
      <ul>
        {links.map(([path, label]) => (
          <li key={path}><Link to={'/' + path}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
