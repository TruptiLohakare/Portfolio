import React from 'react';
import Page from '../Components/Page';
import mmcoe from '../Assets/mmcoe.jpg';
import hsc from '../Assets/hsc.jpg';
import ssc from '../Assets/ssc.jpg';

const items = [
  { img: mmcoe, title: 'Bachelor of Technology in Computer Engineering', place: "Marathwada Mitra Mandal's College of Engineering, Pune", note: '2024 – 2028 | Pursuing | CGPA 8.17' },
  { img: hsc, title: 'HSC Science (12th)', place: 'Vidya Niketan School & Jr. College, Lakhewadi', note: '2023 – 2024 | Completed | 68.50%', extra: 'CET Score: 95.64' },
  { img: ssc, title: 'SSC (10th)', place: 'Goutameshwar Madhyamik Vidyalaya, Gotandi', note: 'Completed | 83.00%' },
];

export default function Education() {
  return (
    <Page id="education" title="Education">
      <div className="grid" style={{ maxWidth: 760, gridTemplateColumns: '1fr' }}>
        {items.map((e) => (
          <div className="ed" key={e.title}>
            <img src={e.img} alt={e.place} />
            <div>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <p>{e.note}</p>
              {e.extra && <p>{e.extra}</p>}
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}
