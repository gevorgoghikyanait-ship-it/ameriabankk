import React from 'react';
import './HeroBanner.css';

function Header({ topTabs, mainMenu, phone, buttonText }) {
  return (
    <header className="ameria-header">
      {/* Վերևի բարակ գիծ */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <nav className="top-tabs">
            {topTabs.map((tab, index) => (
              <a
                key={index}
                href="#"
                className={tab.active ? 'top-tab active' : 'top-tab'}
              >
                {tab.label}
              </a>
            ))}
          </nav>

          <div className="top-utils">
            <span>IR</span>
            <span>Բանկի մասին</span>
            <span>{phone}</span>
            <span>Քարտեզ</span>
            <span>🔍</span>
            <span className="lang">ՀԱՅ ▾</span>
          </div>
        </div>
      </div>

      {/* Հիմնական նավիգացիա */}
      <div className="main-bar">
        <div className="container main-bar-inner">
          <div className="logo">
            <span className="logo-icon">∧</span> AMERIA<strong>BANK</strong>
          </div>

          <nav className="main-nav">
            {mainMenu.map((item, index) => (
              <a key={index} href="#" className="main-nav-item">
                {item}
              </a>
            ))}
          </nav>

          <button className="online-btn">{buttonText} &gt;</button>
        </div>
      </div>
    </header>
  );
}

export default Header;