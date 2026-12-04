import React from 'react';
import './HeroBanner.css';

function HeroBanner({ hashtag, title, subtitle, image, sideButtonText }) {
  return (
    <section className="hero-section">
      {/* Ձախ կողմի նարնջագույն կոճակը */}
      {sideButtonText && (
        <button className="feedback-tab">{sideButtonText}</button>
      )}

      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-hashtag">{hashtag}</p>
          <h1 className="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
        </div>

        <div className="hero-image-box">
          <img src={image} alt={title} className="hero-image" />
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;