import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";
import logo from "../assets/squadsync.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section footer-brand">
          <div className="footer-logo-group">
            <img src={logo} alt="SquadSync Logo" className="footer-logo" />
            <span className="footer-title">SquadSync</span>
          </div>
          <p className="footer-tagline">
            Connect. Play. Thrive. Your sports community awaits.
          </p>
          <div className="footer-social">
            <a href="#" className="social-icon" aria-label="Facebook" title="Facebook">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" style={{width: '24px', height: '24px'}} />
            </a>
            <a href="#" className="social-icon" aria-label="Twitter" title="Twitter">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" style={{width: '24px', height: '24px'}} />
            </a>
            <a href="#" className="social-icon" aria-label="Instagram" title="Instagram">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" style={{width: '24px', height: '24px'}} />
            </a>
            <a href="#" className="social-icon" aria-label="LinkedIn" title="LinkedIn">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733561.png" alt="LinkedIn" style={{width: '24px', height: '24px'}} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/events">Events</Link>
            </li>
            <li>
              <Link to="/venues">Venues</Link>
            </li>
            <li>
              <Link to="/find-buddy">Find Buddy</Link>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div className="footer-section">
          <h4 className="footer-heading">Features</h4>
          <ul className="footer-links">
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/create-profile">Create Profile</Link>
            </li>
            <li>
              <Link to="/create-venue">Create Venue</Link>
            </li>
            <li>
              <Link to="/connect">Connect</Link>
            </li>
          </ul>
        </div>

        {/* Information */}
        <div className="footer-section">
          <h4 className="footer-heading">Information</h4>
          <ul className="footer-links">
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms & Conditions</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4 className="footer-heading">Get In Touch</h4>
          <div className="footer-contact">
            <p>
              <i className="fas fa-envelope"></i> info@squadsync.com
            </p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; 2026 SquadSync. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/privacy">Privacy</Link>
          <span>•</span>
          <Link to="/terms">Terms</Link>
          <span>•</span>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
