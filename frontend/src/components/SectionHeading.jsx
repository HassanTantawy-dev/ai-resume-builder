import React from "react";

function SectionHeading({ number, title, description, children }) {
  return (
    <div className="section-heading">
      <div className="section-heading-content">
        {number && <span className="section-number">{number}</span>}

        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
      </div>

      {children}
    </div>
  );
}

export default SectionHeading;
