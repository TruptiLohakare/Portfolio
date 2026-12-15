import React from 'react';
import Page from '../Components/Page';
import { projects, GITHUB } from '../data';

export default function Projects() {
  return (
    <Page id="projects" title="Projects">
      <div className="grid">
        {projects.map((p) => (
          <a className="pc" key={p.repo} href={`${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <p className="m"><b>Tech stack:</b> {p.tech}</p>
            <span>View project &rarr;</span>
          </a>
        ))}
      </div>
    </Page>
  );
}
