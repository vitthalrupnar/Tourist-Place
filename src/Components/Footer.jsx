import styles from "../Styles/Footer.module.css";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={`py-5 ${styles.footer}`}>
      <div className="container">
        <div className="row d-flex justify-content-between">
          {/* Logo / About */}
          <div className="col-md-3 mb-4">
            <h5>🌍 Travel Explorer</h5>
            <p>
              Discover the best places to visit in India – from beaches to hill
              stations, temples, and historical monuments.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className={styles.footerLink}>Home</Link></li>
              <li><Link to="/tourist-places" className={styles.footerLink}>Tourist Places</Link></li>
              <li><Link to="/beaches" className={styles.footerLink}>Beaches</Link></li>
              <li><Link to="/hillstations" className={styles.footerLink}>Hill Stations</Link></li>
              <li><Link to="/temples" className={styles.footerLink}>Temples</Link></li>
              <li><Link to="/gallery" className={styles.footerLink}>Gallery</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="col-md-3 mb-4">
            <h5>Help</h5>
            <ul className="list-unstyled">
              <li><Link to="/faq" className={styles.footerLink}>FAQ</Link></li>
              <li><Link to="/support" className={styles.footerLink}>Support</Link></li>
              <li><Link to="/terms-and-conditions" className={styles.footerLink}>Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Form */}
          <div className="col-md-3 mb-4">
            <h5>Contact Us</h5>
            <form className={styles.contactForm}>
              <input type="text" placeholder="Your Name" className="form-control mb-2" />
              <input type="email" placeholder="Your Email" className="form-control mb-2" />
              <textarea rows="2" placeholder="Your Message" className="form-control mb-2"></textarea>
              <button type="submit" className="btn btn-warning w-100 rounded-pill">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr className="border-secondary" />
        <p className="text-center mb-0">
          © 2025 Travel Explorer. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
