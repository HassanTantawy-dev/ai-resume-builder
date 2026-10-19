import React from "react";
import FormSection from "./FormSection";
import SectionHeading from "./SectionHeading";

function ResumeForm({
  resume,
  onChange,
  onAddItem,
  onArrayChange,
  onRemoveItem,
}) {
  return (
    <form className="resume-form" onSubmit={(event) => event.preventDefault()}>
      <div className="form-main-heading">
        <span className="eyebrow">YOUR INFORMATION</span>
        <h3>Resume Details</h3>
        <p>Fill in your details to build your resume.</p>
      </div>

      <FormSection
        title="Personal Information"
        description="How employers can identify and contact you."
      >
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            className="form-control"
            name="fullName"
            value={resume.fullName}
            onChange={onChange}
            placeholder="e.g. Hassan Hammam"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Professional Title</label>
          <input
            className="form-control"
            name="jobTitle"
            value={resume.jobTitle}
            onChange={onChange}
            placeholder="e.g. Frontend Developer"
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={resume.email}
              onChange={onChange}
              placeholder="name@example.com"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              className="form-control"
              name="phone"
              value={resume.phone}
              onChange={onChange}
              placeholder="+20 100 000 0000"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            className="form-control"
            name="location"
            value={resume.location}
            onChange={onChange}
            placeholder="City, Country"
          />
        </div>
      </FormSection>

      <FormSection
        title="Professional Summary"
        description="Write a short introduction about yourself."
      >
        <textarea
          className="form-control"
          name="summary"
          rows="4"
          value={resume.summary}
          onChange={onChange}
          placeholder="Describe your background, strengths, and career goals..."
        />
      </FormSection>

      <FormSection
        title="Skills"
        description="Separate each skill with a comma."
      >
        <textarea
          className="form-control"
          name="skills"
          rows="3"
          value={resume.skills}
          onChange={onChange}
          placeholder="React, JavaScript, HTML, CSS, Git"
        />
      </FormSection>

      <FormSection
        title="Work Experience"
        description="Include your previous roles and responsibilities."
      >
        <textarea
          className="form-control"
          name="experience"
          rows="5"
          value={resume.experience}
          onChange={onChange}
          placeholder={
            "Frontend Developer - Company Name\n2025 - Present\nDescribe your responsibilities and achievements..."
          }
        />
      </FormSection>

      <FormSection
        title="Education"
        description="Add your degree, institution, and study period."
      >
        <textarea
          className="form-control"
          name="education"
          rows="4"
          value={resume.education}
          onChange={onChange}
          placeholder={
            "B.Sc. in Computer Science\nUniversity Name\n2024 - 2028"
          }
        />
      </FormSection>

      <FormSection
        title="Awards & Achievements"
        description="Highlight awards, competitions, and recognitions."
      >
        <SectionHeading
          title="Your Awards"
          description="You can add multiple awards."
        >
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() =>
              onAddItem("awards", {
                title: "",
                organization: "",
                date: "",
                level: "",
                description: "",
              })
            }
          >
            <i className="bi bi-plus-lg me-1"></i>
            Add Award
          </button>
        </SectionHeading>

        {resume.awards.map((award, index) => (
          <div className="dynamic-entry" key={index}>
            <div className="dynamic-entry-header">
              <strong>Award #{index + 1}</strong>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => onRemoveItem("awards", index)}
                aria-label={`Remove award ${index + 1}`}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>

            <label className="form-label">Award Title</label>
            <input
              className="form-control mb-3"
              value={award.title}
              onChange={(event) =>
                onArrayChange("awards", index, "title", event.target.value)
              }
              placeholder="e.g. Programming Competition"
            />

            <label className="form-label">Organization</label>
            <input
              className="form-control mb-3"
              value={award.organization}
              onChange={(event) =>
                onArrayChange(
                  "awards",
                  index,
                  "organization",
                  event.target.value,
                )
              }
              placeholder="e.g. ICPC"
            />

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date</label>
                <input
                  type="month"
                  className="form-control"
                  value={award.date}
                  onChange={(event) =>
                    onArrayChange("awards", index, "date", event.target.value)
                  }
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Level</label>
                <select
                  className="form-select"
                  value={award.level}
                  onChange={(event) =>
                    onArrayChange("awards", index, "level", event.target.value)
                  }
                >
                  <option value="">Select level</option>
                  <option value="Local">Local</option>
                  <option value="Regional">Regional</option>
                  <option value="National">National</option>
                  <option value="International">International</option>
                </select>
              </div>
            </div>

            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              value={award.description}
              onChange={(event) =>
                onArrayChange(
                  "awards",
                  index,
                  "description",
                  event.target.value,
                )
              }
              placeholder="Describe the award or achievement..."
            />
          </div>
        ))}
      </FormSection>

      <FormSection
        title="Extracurricular Activities"
        description="Show your leadership, teamwork, and volunteering."
      >
        <SectionHeading
          title="Your Activities"
          description="Student activities, clubs, and volunteering."
        >
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() =>
              onAddItem("activities", {
                name: "",
                organization: "",
                role: "",
                duration: "",
                description: "",
              })
            }
          >
            <i className="bi bi-plus-lg me-1"></i>
            Add Activity
          </button>
        </SectionHeading>

        {resume.activities.map((activity, index) => (
          <div className="dynamic-entry" key={index}>
            <div className="dynamic-entry-header">
              <strong>Activity #{index + 1}</strong>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => onRemoveItem("activities", index)}
                aria-label={`Remove activity ${index + 1}`}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>

            <label className="form-label">Activity Name</label>
            <input
              className="form-control mb-3"
              value={activity.name}
              onChange={(event) =>
                onArrayChange("activities", index, "name", event.target.value)
              }
              placeholder="e.g. Student Activity"
            />

            <label className="form-label">Organization</label>
            <input
              className="form-control mb-3"
              value={activity.organization}
              onChange={(event) =>
                onArrayChange(
                  "activities",
                  index,
                  "organization",
                  event.target.value,
                )
              }
              placeholder="e.g. GDG On Campus"
            />

            <label className="form-label">Your Role</label>
            <input
              className="form-control mb-3"
              value={activity.role}
              onChange={(event) =>
                onArrayChange("activities", index, "role", event.target.value)
              }
              placeholder="e.g. Frontend Team Lead"
            />

            <label className="form-label">Duration</label>
            <input
              className="form-control mb-3"
              value={activity.duration}
              onChange={(event) =>
                onArrayChange(
                  "activities",
                  index,
                  "duration",
                  event.target.value,
                )
              }
              placeholder="e.g. 2025 - Present"
            />

            <label className="form-label">
              Responsibilities & Achievements
            </label>
            <textarea
              className="form-control"
              rows="3"
              value={activity.description}
              onChange={(event) =>
                onArrayChange(
                  "activities",
                  index,
                  "description",
                  event.target.value,
                )
              }
              placeholder="Describe your contributions and impact..."
            />
          </div>
        ))}
      </FormSection>

      <FormSection
        title="Target Job"
        description="Optional: describe the job you are applying for."
      >
        <textarea
          className="form-control"
          name="jobDescription"
          rows="4"
          value={resume.jobDescription}
          onChange={onChange}
          placeholder="Paste the job description here..."
        />
      </FormSection>

      <div className="form-note">
        <i className="bi bi-info-circle me-2"></i>
        Your changes appear in the resume preview automatically.
      </div>
    </form>
  );
}

export default ResumeForm;
