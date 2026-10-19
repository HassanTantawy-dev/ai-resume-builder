import React, { useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import { parseSkills, hasContent } from "../utils/resumeHelpers";

function ResumePreview({ resume }) {
  const resumeRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfError, setPdfError] = useState(null);

  const skills = parseSkills(resume.skills);
  const awards = resume.awards.filter(hasContent);
  const activities = resume.activities.filter(hasContent);

  const hasContact = resume.email || resume.phone || resume.location;

  const handleDownloadPdf = async () => {
    if (isGenerating) return;

    if (!resumeRef.current) {
      setPdfError("Resume preview is not available to export.");
      return;
    }

    try {
      setPdfError(null);
      setIsGenerating(true);

      const element = resumeRef.current;
      element.classList.add("exporting-pdf");

      const fileName = `${resume.fullName?.trim() || "Resume"}.pdf`;

      const opt = {
        margin: 10,
        filename: fileName,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          letterRendering: true,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: {
          mode: ["css", "legacy"],
          avoid: [
            ".resume-section",
            ".resume-entry",
            ".resume-header",
            ".resume-skills",
          ],
        },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      setPdfError(
        error?.message
          ? `Failed to generate PDF: ${error.message}`
          : "An error occurred while generating the PDF. Please try again."
      );
    } finally {
      if (resumeRef.current) {
        resumeRef.current.classList.remove("exporting-pdf");
      }
      setIsGenerating(false);
    }
  };

  return (
    <div className="preview-panel">
      <div className="preview-toolbar">
        <div>
          <span className="preview-status"></span>
          <strong>Live Preview</strong>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className="preview-format">Resume</span>
          <button
            type="button"
            className="btn btn-primary btn-sm d-inline-flex align-items-center"
            onClick={handleDownloadPdf}
            disabled={isGenerating}
            title="Download PDF"
          >
            {isGenerating ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Generating PDF...
              </>
            ) : (
              <>
                <i className="bi bi-download me-2"></i>
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {pdfError && (
        <div
          className="alert alert-danger alert-dismissible fade show d-flex align-items-center mt-2 mb-3 py-2 px-3"
          role="alert"
        >
          <i className="bi bi-exclamation-triangle-fill me-2 fs-6 flex-shrink-0"></i>
          <div className="small flex-grow-1">{pdfError}</div>
          <button
            type="button"
            className="btn-close py-2"
            aria-label="Close"
            onClick={() => setPdfError(null)}
          ></button>
        </div>
      )}

      <article ref={resumeRef} className="resume-paper">
        <header className="resume-header">
          <h1>{resume.fullName || "Your Name"}</h1>

          <p className="resume-job-title">
            {resume.jobTitle || "Your Professional Title"}
          </p>

          {hasContact && (
            <div className="resume-contact">
              {resume.email && (
                <span>
                  <i className="bi bi-envelope"></i>
                  {resume.email}
                </span>
              )}

              {resume.phone && (
                <span>
                  <i className="bi bi-telephone"></i>
                  {resume.phone}
                </span>
              )}

              {resume.location && (
                <span>
                  <i className="bi bi-geo-alt"></i>
                  {resume.location}
                </span>
              )}
            </div>
          )}
        </header>

        {resume.summary.trim() && (
          <section className="resume-section">
            <h2>Professional Summary</h2>
            <p className="resume-paragraph">{resume.summary}</p>
          </section>
        )}

        {skills.length > 0 && (
          <section className="resume-section">
            <h2>Skills</h2>

            <div className="resume-skills">
              {skills.map((skill, index) => (
                <span key={`${skill}-${index}`}>{skill}</span>
              ))}
            </div>
          </section>
        )}

        {resume.experience.trim() && (
          <section className="resume-section">
            <h2>Work Experience</h2>
            <p className="resume-paragraph">{resume.experience}</p>
          </section>
        )}

        {resume.education.trim() && (
          <section className="resume-section">
            <h2>Education</h2>
            <p className="resume-paragraph">{resume.education}</p>
          </section>
        )}

        {awards.length > 0 && (
          <section className="resume-section">
            <h2>Awards & Achievements</h2>

            {awards.map((award, index) => (
              <div className="resume-entry" key={index}>
                {award.title && <h3>{award.title}</h3>}

                <p className="resume-entry-meta">
                  {[award.organization, award.level, award.date]
                    .filter(Boolean)
                    .join(" • ")}
                </p>

                {award.description && (
                  <p className="resume-paragraph">{award.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {activities.length > 0 && (
          <section className="resume-section">
            <h2>Extracurricular Activities</h2>

            {activities.map((activity, index) => (
              <div className="resume-entry" key={index}>
                {activity.name && <h3>{activity.name}</h3>}

                <p className="resume-entry-meta">
                  {[activity.organization, activity.role, activity.duration]
                    .filter(Boolean)
                    .join(" • ")}
                </p>

                {activity.description && (
                  <p className="resume-paragraph">{activity.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {resume.jobDescription.trim() && (
          <div className="target-job-note">
            <i className="bi bi-lightbulb me-2"></i>
            Target job information is saved for future resume tailoring.
          </div>
        )}

        {!resume.summary.trim() &&
          !resume.skills.trim() &&
          !resume.experience.trim() &&
          !resume.education.trim() &&
          awards.length === 0 &&
          activities.length === 0 && (
            <div className="preview-empty">
              <i className="bi bi-file-earmark-text"></i>
              <h3>Your resume starts here</h3>
              <p>
                Fill in the form to see your information appear in this preview.
              </p>
            </div>
          )}
      </article>

      <p className="preview-footnote">
        <i className="bi bi-shield-check me-1"></i>
        Preview updates as you edit your details.
      </p>
    </div>
  );
}

export default ResumePreview;
