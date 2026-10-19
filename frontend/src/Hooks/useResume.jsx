import { useState } from "react";
import { initialResume } from "../utils/initialResume";

function useResume() {
  const [resume, setResume] = useState(initialResume);

  function handleChange(event) {
    const { name, value } = event.target;

    setResume((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function addItem(section, newItem) {
    setResume((previous) => ({
      ...previous,
      [section]: [...previous[section], newItem],
    }));
  }

  function updateItem(section, index, field, value) {
    setResume((previous) => ({
      ...previous,
      [section]: previous[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function removeItem(section, index) {
    setResume((previous) => ({
      ...previous,
      [section]: previous[section].filter((_, i) => i !== index),
    }));
  }

  return {
    resume,
    handleChange,
    addItem,
    updateItem,
    removeItem,
  };
}

export default useResume;
