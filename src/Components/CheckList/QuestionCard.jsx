import React, { useState, useEffect } from "react";
import DoodleCanvas from "./DoodleCanvas";

const QuestionCard = ({ question, index, total, savedAnswer, onNext, onPrevious, title }) => {
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [textAnswer, setTextAnswer] = useState("");
  const [comment, setComment] = useState("");
  const [imageFiles, setImageFiles] = useState([]);

  useEffect(() => {
    setSelectedOptionId(savedAnswer?.answerId || "");

    if (
      ["Upload Image", "Take Picture", "Upload Image With Point To Select"].includes(question?.questionType)
    ) {
      if (Array.isArray(savedAnswer?.answer)) {
        setImageFiles(savedAnswer.answer);
      } else {
        setImageFiles([]);
      }
      setTextAnswer("");
    } else {
      setImageFiles([]);
      setTextAnswer(typeof savedAnswer?.answer === "string" ? savedAnswer?.answer : "");
    }

    setComment(savedAnswer?.comment || "");
  }, [question, savedAnswer]);

  const handleAnswer = () => {
    let answerValue = "";

    if (["Add Text to Fill Out", "Select Date"].includes(question?.questionType)) {
      answerValue = textAnswer.trim();
    } else if (
      ["Upload Image", "Take Picture", "Upload Image With Point To Select"].includes(question?.questionType)
    ) {
      answerValue = imageFiles;
    } else {
      const selectedOption = question.options.find((opt) => opt._id === selectedOptionId);
      answerValue = selectedOption?.choices || "";
    }

    const answer = {
      questionId: question._id,
      answerId: selectedOptionId || null,
      answer: imageFiles.length ? imageFiles : answerValue,
      comment,
    };

    onNext(answer);
  };

  return (
    <div className="p-3 bg-white rounded shadow">
      <div className="d-flex justify-content-between">
        <h5 className="fw-bold">Checklist : {title}</h5> <br /> <br />
        <span className="badge bg-dark">Q{index + 1}/{total}</span>
      </div>
        <h5 className="fw-bold">Question Type : {question?.questionType}</h5>

      <h6 className="text-primary text-decoration-underline text-center my-3">
        Question {index + 1}
      </h6>

      <div className="bg-light p-3 rounded">
        <div className="fw-semibold">
          Question : {question?.question}{" "}
          {question?.required && <span className="text-danger">(Required)</span>}
        </div>

        {question?.instruction?.trim() && (
          <div className="text-muted fst-italic small mt-2">
            <strong>Instruction:</strong>{" "}
            <span dangerouslySetInnerHTML={{ __html: question.instruction }} />
          </div>
        )}

        {question?.comment?.trim() && (
          <div className="text-muted fst-italic small">
            <strong>Comment:</strong>{" "}
            <span dangerouslySetInnerHTML={{ __html: question.comment }} />
          </div>
        )}

        <div className="mt-3">
          {/* Paint Doodle */}
          {question?.questionType === "Upload Image With Point To Select" && question?.image && (
            <DoodleCanvas
              imageUrl={question.image}
              onSave={(base64Image) => setImageFiles([base64Image])}
            />
          )}

          {question?.questionType === "Add Text to Fill Out" && (
            <input
              type="text"
              className="form-control"
              value={textAnswer}
              placeholder="Enter your answer"
              onChange={(e) => setTextAnswer(e.target.value)}
            />
          )}

          {question?.questionType === "Select Date" && (
            <input
              type="date"
              className="form-control"
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
            />
          )}

          {(question?.questionType === "Upload Image" || question?.questionType === "Take Picture") && (
            <input
              type="file"
              accept="image/*"
              className="form-control"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files);
                setImageFiles(files);
              }}
            />
          )}

          {["Select Answer", "Drop Down Answer"].includes(question?.questionType) &&
            question?.options?.map((option) => {
              const isSelected = selectedOptionId === option._id;
              let selectedClass = "";

              switch (option.action) {
                case "correct":
                  selectedClass = "selected-success";
                  break;
                case "wrong":
                  selectedClass = "selected-danger";
                  break;
                case "warning":
                  selectedClass = "selected-warning";
                  break;
                default:
                  selectedClass = "selected-secondary";
              }

              return (
                <button
                  key={option._id}
                  className={`btn w-100 mb-2 option-btn ${isSelected ? selectedClass : ""}`}
                  onClick={() => setSelectedOptionId(option._id)}
                >
                  {option.choices}
                </button>
              );
            })}
        </div>
      </div>

      <textarea
        className="form-control my-3"
        placeholder="Comment"
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>

      <div className="d-flex justify-content-between">
        <button
          className="btn btn-outline-secondary"
          onClick={onPrevious}
          disabled={index === 0}
        >
          Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={handleAnswer}
          disabled={
            question?.required &&
            (
              (["Add Text to Fill Out", "Select Date"].includes(question?.questionType) && !textAnswer.trim()) ||
              (["Upload Image", "Take Picture", "Upload Image With Point To Select"].includes(question?.questionType) && !imageFiles.length) ||
              (["Select Answer", "Drop Down Answer"].includes(question?.questionType) && !selectedOptionId)
            )
          }
        >
          {index === total - 1 ? "Continue to Signature" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
