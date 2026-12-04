import React from 'react';
import './ServiceCard.css';

function ServiceCard({ title, description, buttonText, image }) {
  return (
    <div className="service-card">
      <div className="service-card-left">
        <h3 className="service-card-title">{title}</h3>
        <p className="service-card-desc">{description}</p>
        <button className="service-card-btn">{buttonText}</button>
      </div>

      <div className="service-card-right">
        <img src={image} alt={title} className="service-card-img" />
      </div>
    </div>
  );
}

export default ServiceCard;