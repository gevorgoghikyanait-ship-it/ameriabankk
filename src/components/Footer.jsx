import React from 'react';
import './Footer.css';

function Footer({ columns, contactInfo, bottomNote }) {
  return (
    <footer className="ameria-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-columns">
            {columns.map((col, idx) => (
              <div key={idx} className="footer-col">
                <h4 className="footer-col-title">{col.title}</h4>
                <ul className="footer-list">
                  {col.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a href="#" className="footer-link">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-contact">
            <div className="contact-item">
              <span className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.5" />
                </svg>
              </span>
              <div>
                <h4 className="contact-title">{contactInfo.officeTitle}</h4>
                <p className="contact-text">{contactInfo.address}</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div>
                <p className="contact-text">{contactInfo.phoneLabel}</p>
                <p className="contact-text">{contactInfo.phones}</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div>
                <a href={`mailto:${contactInfo.email}`} className="contact-email">
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a href="#" aria-label="Telegram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.5 3.5L2.5 10.8c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 11.3-7.1c.5-.3 1-.1.6.2l-9.2 8.3-.3 5c.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.9-1.4-1.7z" />
              </svg>
            </a>
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="TikTok">♪</a>
          </div>

          <p className="footer-note">{bottomNote}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;