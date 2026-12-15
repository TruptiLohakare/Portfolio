import React from 'react';
import Page from '../Components/Page';
import { certificates, CERT_REPO } from '../data';

export default function Certificates() {
  return (
    <Page id="certificates" title="Certificates">
      <div className="cert">
        <p>
          My most important certificates are below. The rest (MongoDB, MathWorks, Digital Marketing and more) are in my
          GitHub repository.
        </p>
        {certificates.map((c) => (
          <div className="cr" key={c.name}>
            <span>{c.name}</span>
            <span>
              <a href={c.view} target="_blank" rel="noreferrer">View</a>
              <a href={c.download} target="_blank" rel="noreferrer">Download</a>
            </span>
          </div>
        ))}
        <div className="cta">
          <a className="btn" href={CERT_REPO} target="_blank" rel="noreferrer">View all certificates on GitHub</a>
        </div>
      </div>
    </Page>
  );
}
