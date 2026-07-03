import React from 'react';

export default function ExampleCard({ title, children }) {
  return (
    <article className="example-card">
      <h3>{title}</h3>
      <div>{children}</div>
    </article>
  );
}
