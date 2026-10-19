import React from "react";
import "./../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a href="#home" className="footer-brand">
            <i className="bi bi-file-earmark-person me-2"></i>
            ResumeAI
          </a>

          <p>
            Helping you present your professional Story with clarity and
            confidence.
          </p>

          <a href="#builder" className="footer-link">
            Build your resume
            <i className="bi bi-arrow-up-right ms-2"></i>
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
