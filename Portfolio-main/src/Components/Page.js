import React from 'react';
import { Link } from 'react-router-dom';

// Common wrapper for inner pages: close button + heading.
export default function Page({ id, title, kicker, children }) {
  return (
    <div id={id} className="view">
      <Link className="x" to="/" aria-label="Close">&times;</Link>
      {kicker && <p className="k">{kicker}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  );
}
