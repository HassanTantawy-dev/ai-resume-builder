import React from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import useResume from "../Hooks/useResume";
import "./../styles/Builder.css";

function Builder() {
  const { resume, handleChange, addItem, updateItem, removeItem } = useResume();

  return (
    <section className="builder-page" id="builder">
      <div className="container">
        <div className="builder-intro text-center">
          <span className="eyebrow">RESUME WORKSPACE</span>
          <h2>Create Your Professional Resume</h2>
          <p>
            Enter your information and see your resume take shape in real time.
          </p>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-xl-5">
            <ResumeForm
              resume={resume}
              onChange={handleChange}
              onAddItem={addItem}
              onArrayChange={updateItem}
              onRemoveItem={removeItem}
            />
          </div>

          <div className="col-12 col-xl-7">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Builder;
