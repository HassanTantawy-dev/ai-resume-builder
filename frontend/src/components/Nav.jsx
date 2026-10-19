import React from "react";
import "./../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top resume-navbar">
      <div className="container">
        <a className="navbar-brand brand-logo" href="#home">
          <span className="brand-icon">
            <i className="bi bi-file-earmark-person"></i>
          </span>
          ResumeAI
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <a className="nav-link" href="#home">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#features">
                Features
              </a>
            </li>

                        <li className="nav-item">
              <a className="btn btn-primary navbar-cta" href="#builder">
                Build My Resume
                <i className="bi bi-arrow-up-right ms-2"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
