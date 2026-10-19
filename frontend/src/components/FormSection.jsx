import React from "react";

function FormSection({ title, description, children }) {
  return (
    <section className="form-section">
      <div className="form-section-title">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>

      {children}
    </section>
  );
}

export default FormSection;
