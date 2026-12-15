import React from 'react';
import Page from '../Components/Page';
import { skills } from '../data';

export default function Skills() {
  return (
    <Page id="skills" title="Skills">
      {skills.map(([group, items]) => (
        <section className="sg" key={group}>
          <h3>{group}</h3>
          <div className="ic">
            {items.map(([file, name]) => (
              <div key={name}>
                <img src={`${process.env.PUBLIC_URL}/images/skills/${file}`} alt="" width="80" height="80" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </Page>
  );
}
