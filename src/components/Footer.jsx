import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section footer-left">
          <h3>PINKMOON Technologies Private Limited</h3>
          <p>Vijayawada | Hyderabad.</p>
          <p>INDIA</p>
        </div>

        <div className="footer-section footer-center">
          <div className="footer-contact">
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:info@pinkmoontech.com">info@pinkmoontech.com</a>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <a href="tel:+917396253199">+91 73962 53199</a>
              <span className="business-hours">(Sales & business calls only)</span>
            </div>
          </div>
        </div>

        <div className="footer-section footer-right">
          <div className="social-icons">
            <a
              href="https://facebook.com/pinkmoon"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon facebook"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon instagram"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon youtube"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>
            <a
              href="https://wa.me/917396253199"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 PINKMOON Technologies Pvt Ltd. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">T&C</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
