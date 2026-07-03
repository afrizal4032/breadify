import React from 'react';

export default function RunningText({ text }) {
  return (
    <div className="running-text-wrap">
      <section className="running-text">
        <div className="marquee-track">
          {[...Array(6)].map((_, i) => (
            <span key={i}>{text}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
