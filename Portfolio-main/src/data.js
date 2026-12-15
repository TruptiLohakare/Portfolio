// All personal details are kept here so they are easy to edit.
import resume from './Pages/Resume/Trupti_Lohakare_Resume.pdf';

export const EMAIL = 'lohakaretrupti486@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/trupti-lohakare-75b415330/';
export const GITHUB = 'https://github.com/TruptiLohakare';
export const RESUME = resume;
export const CERT_REPO = GITHUB + '/-All-Certificate';
const cert = (f) => `${CERT_REPO}/blob/main/${encodeURIComponent(f)}`;

export const projects = [
  { name: 'Voice Cloning and Detection', repo: 'voice-cloning', tech: 'Python, FastAPI, JavaScript, Kotlin',
    desc: 'A Smart India Hackathon prototype with consent management. The analyzer uses spectral features to estimate whether speech is AI-generated; cloning currently runs in demo mode.' },
  { name: 'Alumni Hub', repo: 'Alumni--Hub', tech: 'React, Node.js, Express, MongoDB, Firebase',
    desc: 'A web app for a college alumni community with sign-in, group chat and event updates.' },
  { name: 'AI Urban Intelligence', repo: 'AI-Urban-Intelligence', tech: 'React, Tailwind CSS, Leaflet',
    desc: 'A road monitoring dashboard with incident, map and citizen report screens, plus an image testing page for YOLOv8 pothole detection.' },
  { name: 'Cafeteria Management System', repo: 'cafeteria-management-system', tech: 'HTML, CSS, JavaScript, PHP, MySQL',
    desc: 'A team project of three for food ordering, order status and feedback. I mainly worked on the frontend.' },
];

export const certificates = [
  ['AWS Academy Cloud Architecting', 'AWS_Academy_Cloud_Architecting___.pdf'],
  ['AWS Academy Cloud Foundations', 'AWS_Academy_Cloud_Foundations__.pdf'],
  ['Smart India Hackathon', 'SIH HACKTHON.pdf'],
  ['Infosys: Data Structures and Algorithms using Java', 'infosys certificate (data structure and alogorithm using java.pdf'],
].map(([name, file]) => ({ name, view: cert(file), download: cert(file).replace('/blob/', '/raw/') }));

export const skills = [
  ['Programming Languages', [['python.svg', 'Python'], ['java.svg', 'Java'], ['javascript.svg', 'JavaScript']]],
  ['Web Technology', [['html.svg', 'HTML'], ['css.svg', 'CSS']]],
  ['Libraries & Frameworks', [['react.svg', 'React.js'], ['tailwind.svg', 'Tailwind'], ['nodejs.png', 'Node.js'], ['pandas.svg', 'Pandas'], ['matplotlib.png', 'Matplotlib'], ['numpy.svg', 'NumPy']]],
  ['Tools & Databases', [['mongoDB.svg', 'MongoDB'], ['mysql.svg', 'MySQL'], ['git.svg', 'Git'], ['canva.svg', 'Canva'], ['github1.webp', 'GitHub'], ['vs.webp', 'VSCode'], ['matlab.svg', 'MATLAB']]],
];
