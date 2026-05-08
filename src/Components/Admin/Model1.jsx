// Model1.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const questions = [
  "Condensed in Good Condition",
  "Brakes in Good Working Order",
  "Tires Have Proper Tread Depth",
];

const Model1 = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setSelectedOption("");
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setSelectedOption("");
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleOptionSelect = (value) => {
    setSelectedOption(value);
  };

  return (
    <div
      className="p-3 rounded-4 shadow bg-white"
      style={{
        width: "100%",
        maxWidth: "680px",
        margin: "auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Checklist</h5>
        <span className="badge bg-dark fs-6 px-3 py-2 rounded-pill">
          Q{currentQuestionIndex + 1}/{questions.length}
        </span>
      </div>

      <h6 className="text-center fw-bold text-primary text-decoration-underline mb-3">
        {`Question ${currentQuestionIndex + 1}`}
      </h6>

      <div className="mb-3 p-3 bg-light rounded-3 shadow-sm">
        <div className="mb-2">
          <span className="fw-semibold text-dark d-flex align-items-center">
            <i className="bi bi-patch-check-fill text-success me-2"></i>
            {questions[currentQuestionIndex]}
          </span>
        </div>

        <div className="d-flex flex-wrap gap-2 mt-2">
          {["Yes", "No", "NA"].map((option) => (
            <button
              key={option}
              className={`btn btn-md w-100 ${
                selectedOption === option
                  ? option === "Yes"
                    ? "btn-success"
                    : option === "No"
                    ? "btn-danger"
                    : "btn-secondary"
                  : `btn-outline-${
                      option === "Yes"
                        ? "success"
                        : option === "No"
                        ? "danger"
                        : "secondary"
                    }`
              }`}
              onClick={() => handleOptionSelect(option)}
            >
              {option === "NA" ? "Not Applicable (Propulsion)" : option}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="cat1-comments" className="form-label fw-bold mb-1">
          Comments{" "}
          <small className="text-muted d-block">
            (If the Required Item Does Not Work)
          </small>
        </label>
        <textarea
          className="form-control rounded-3"
          id="cat1-comments"
          placeholder="Type here..."
          rows="3"
        ></textarea>
      </div>

      <div className="mb-3">
        <div className="progress" style={{ height: "6px" }}>
          <div
            className="progress-bar bg-primary"
            role="progressbar"
            style={{
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="d-flex justify-content-between">
        <button
          className="btn btn-outline-secondary px-3 py-2"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <i className="bi bi-arrow-left me-1"></i> Previous
        </button>
        <button
          className="btn btn-primary px-3 py-2"
          onClick={handleNext}
          disabled={currentQuestionIndex === questions.length - 1}
        >
          Next <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>
    </div>
  );
};

export default Model1;
