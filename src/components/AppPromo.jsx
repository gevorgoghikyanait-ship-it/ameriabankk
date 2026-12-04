import React from 'react';
import './AppPromo.css';

function AppPromo({ image, title, description, buttonText }) {
  return (
    <section className="app-promo-section">
      <div className="container app-promo-inner">
        <div className="app-promo-left">
          <img src={image} alt={title} className="app-promo-img" />
        </div>

        <div className="app-promo-right">
          <h2 className="app-promo-title">{title}</h2>
          <p className="app-promo-desc">{description}</p>
          <button className="app-promo-btn">{buttonText}</button>
        </div>
      </div>
    </section>
  );
}

export default AppPromo;