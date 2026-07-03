import React, { useEffect, useState } from 'react';

export default function Slider({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!items || items.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [items]);

  if (!items || items.length === 0) return null;

  const goToSlide = (index) => setCurrentIndex(index);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % items.length);

  return (
    <section className="slider-section" id="slider">
      <div className="slider-header">
        <div>
          <p className="slider-label">Promo Eksklusif</p>
          <h2>Waktu Terbaik untuk Menikmati Roti Fresh</h2>
          <p className="slider-intro">Temukan sajian roti dan pastry pilihan dengan promo spesial dari Breadify.</p>
        </div>
        <div className="slider-actions">
          <button type="button" className="slider-nav-btn" onClick={prevSlide} aria-label="Slide sebelumnya">
            ‹
          </button>
          <button type="button" className="slider-nav-btn" onClick={nextSlide} aria-label="Slide berikutnya">
            ›
          </button>
        </div>
      </div>

      <div className="slider-box">
        {items.map((item, index) => (
          <div key={item.id} className={`slide-item ${index === currentIndex ? 'active' : ''}`}>
            <img src={item.image} alt={item.title} />
            <div className="slide-overlay" />
            <div className="slide-caption">
              <span className="slide-badge">Terbaik untuk Hari Ini</span>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
              <button
                type="button"
                className="btn btn-primary slide-cta"
                onClick={() => {
                  const sectionId = item.targetSection || 'best-seller';
                  const section = document.getElementById(sectionId);
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Lihat Menu
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="slide-indicators">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`indicator-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Pergi ke slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
