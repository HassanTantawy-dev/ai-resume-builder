import React from "react";
import "./../styles/Home.css";

function Home() {
  const features = [
    {
      icon: "bi-lightning-charge",
      title: "Easy to Build",
      description: "Create your resume using a simple and organized form.",
    },
    {
      icon: "bi-eye",
      title: "Live Preview",
      description:
        "See your resume update instantly as you enter your details.",
    },
    {
      icon: "bi-trophy",
      title: "Highlight Achievements",
      description: "Showcase awards, activities, projects, and experience.",
    },
    {
      icon: "bi-phone",
      title: "Responsive Design",
      description: "Build your resume on desktop, tablet, or mobile.",
    },
  ];

  return (
    <>
      <section className="home-hero" id="home">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="hero-badge">
                <i className="bi bi-stars me-2"></i>
                Your career starts here
              </span>

              <h1 className="hero-title">
                Build a Resume That
                <span> Opens Doors.</span>
              </h1>

              <p className="hero-description">
                Create a professional resume that highlights your skills,
                experience, awards, and achievements. Make your next career move
                with confidence.
              </p>

              <div className="hero-actions">
                <a href="#builder" className="btn btn-primary btn-lg">
                  Create My Resume
                  <i className="bi bi-arrow-right ms-2"></i>
                </a>

                <a
                  href="#features"
                  className="btn btn-outline-secondary btn-lg"
                >
                  Explore Features
                </a>
              </div>

              <div className="hero-trust">
                <i className="bi bi-check-circle-fill"></i>
                Simple to use
                <span>•</span>
                Live preview
                <span>•</span>
                Professional layout
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-visual">
                <div className="visual-decoration decoration-one"></div>
                <div className="visual-decoration decoration-two"></div>

                <div className="sample-resume">
                  <div className="sample-resume-header">
                    <div className="sample-avatar">
                      <i className="bi bi-person-fill"></i>
                    </div>

                    <div>
                      <h3>Your Name</h3>
                      <p>Software Developer</p>
                    </div>
                  </div>

                  <div className="sample-contact">
                    <span>
                      <i className="bi bi-envelope"></i>
                      your@email.com
                    </span>
                    <span>
                      <i className="bi bi-geo-alt"></i>
                      Your Location
                    </span>
                  </div>

                  <div className="sample-line"></div>

                  <div className="sample-section">
                    <h4>PROFILE</h4>
                    <div className="sample-bar wide"></div>
                    <div className="sample-bar medium"></div>
                    <div className="sample-bar short"></div>
                  </div>

                  <div className="sample-section">
                    <h4>EXPERIENCE</h4>
                    <strong>Software Developer</strong>
                    <div className="sample-bar wide"></div>
                    <div className="sample-bar medium"></div>
                  </div>

                  <div className="sample-section">
                    <h4>SKILLS</h4>
                    <div className="sample-skills">
                      <span>React</span>
                      <span>JavaScript</span>
                      <span>CSS</span>
                    </div>
                  </div>

                  <div className="sample-floating-card">
                    <i className="bi bi-check-circle-fill"></i>
                    Ready to stand out
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="container">
          <div className="section-intro text-center">
            <span className="eyebrow">WHY RESUMEAI?</span>
            <h2>Everything You Need to Stand Out</h2>
            <p>
              The essential tools to present your professional story clearly and
              confidently.
            </p>
          </div>

          <div className="row g-4 mt-3">
            {features.map((feature) => (
              <div className="col-sm-6 col-lg-3" key={feature.title}>
                <article className="feature-card h-100">
                  <div className="feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
