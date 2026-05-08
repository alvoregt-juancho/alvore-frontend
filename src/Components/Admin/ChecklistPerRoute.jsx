import React, { useState } from "react";

const sampleChecklist = {
  title: "Vehicle Safety Checklist",
  questions: [
    {
      id: 1,
      question: "Speed Check?",
      type: "mcq",
      options: ["Above limit", "Below limit"],
    },
    {
      id: 2,
      question: "Any damage noticed?",
      type: "text",
    },
  ],
};

function ChecklistFill() {
  const [answers, setAnswers] = useState({});

  const handleAnswerChange = (qId, value) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Answers:", answers);
    alert("Checklist submitted! Check console.");
  };

  return (
    <div>
      <h2>Fill Checklist: {sampleChecklist.title}</h2>
      <form onSubmit={handleSubmit}>
        {sampleChecklist.questions.map((q) => (
          <div key={q.id} style={{ marginTop: "20px" }}>
            <label>{q.question}</label>
            {q.type === "mcq" ? (
              <select
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                required
              >
                <option value="">Select an option</option>
                {q.options.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                required
              />
            )}
          </div>
        ))}

        <button type="submit" style={{ marginTop: "20px" }}>
          Submit Answers
        </button>
      </form>
    </div>
  );
}

export default ChecklistFill;
