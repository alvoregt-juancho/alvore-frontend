
First half -


array me checklist me image upload 
fiiled checklist me dobara filled na ho 
route number bug

--------------------------------------------------------
Second half -

reports 

--------------------------------------------------

// ChecklistModal.js
import React, { useState, useEffect, useRef } from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fillChecklist, fetchAllChecklists, fetchChecklistsByDriverid } from "../../Redux/Slice/CheckListSlice";
import "./ChecklistModal.css";
import SignatureCanvas from "react-signature-canvas";

const ChecklistModal = ({ show, handleClose, checklist }) => {
  const dispatch = useDispatch();
  const questions = checklist?.answers || [];
  const sigCanvasRef = useRef();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [comment, setComment] = useState("");
  const [step, setStep] = useState("question"); // 'question' ya 'signature'
  const [signatureData, setSignatureData] = useState(""); // base64 signature

  const [error, setError] = useState("");

  const [answers, setAnswers] = useState([]);
  const { checklists, selectedChecklist } = useSelector((state) => state.checklist);
  console.log("checklist", checklist);
  const handleOptionSelect = (optionId) => {
    setSelectedOptionId(optionId);
  };

  useEffect(() => {
    if (!show) {
      setCurrentQuestionIndex(0);
      setSelectedOptionId("");
      setComment("");
      setAnswers([]);
      setStep("question");
      setSignatureData("");
      if (sigCanvasRef.current) {
        sigCanvasRef.current.clear();
      }
    }
  }, [show]);

  const handleSaveAnswer = (optionId = selectedOptionId, commentText = comment) => {
    const current = questions[currentQuestionIndex];
    const newAnswer = {
      questionId: current._id,
      answerId: optionId,
      comment: commentText,
    };

    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = newAnswer;
    setAnswers(updatedAnswers);
    return updatedAnswers;
  };



  const handleNext = () => {
    const current = questions[currentQuestionIndex];

    if (current.required && !selectedOptionId) {
      setError("This question is required.");
      return;
    }

    setError("");
    handleSaveAnswer(selectedOptionId, comment);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      const nextAnswer = answers[currentQuestionIndex + 1];
      setSelectedOptionId(nextAnswer?.answerId || "");
      setComment(nextAnswer?.comment || "");
    } else {
      // Last question ho gaya – go to signature
      setStep("signature");
    }
  };



  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const prevAnswer = answers[currentQuestionIndex - 1];
      setSelectedOptionId(prevAnswer?.answerId || "");
      setComment(prevAnswer?.comment || "");
    }
  };

  const handleClearSignature = () => {
    sigCanvasRef.current.clear();
    setSignatureData("");
  };

  const handleSubmitChecklist = () => {
    if (!sigCanvasRef.current || sigCanvasRef.current.isEmpty()) {
      alert("Please sign before submitting.");
      return;
    }

    const signature = sigCanvasRef.current.toDataURL("image/png"); // ✅ trimmed version removed

    setSignatureData(signature);
    const roleName = localStorage.getItem('roleName')
    const userId = localStorage.getItem('userId')
    const updatedAnswers = handleSaveAnswer(selectedOptionId, comment); // Final save
    const payload = {
      checklistId: checklist._id,
      BranchId: checklist?.branches[0]?._id,
      driverId: localStorage.getItem("userId"),
      answers: updatedAnswers,
      signature, // base64 image
    };
    dispatch(fillChecklist(payload))
      .then((res) => {
        if (res?.payload?.message == 'Checklist already filled by this driver')
          alert("You have already filled this checklist.");
        else {
          alert("Checklist submitted successfully!");
        }
        if (roleName == 'Admin') {
          dispatch(fetchAllChecklists());
        } else {
          dispatch(fetchChecklistsByDriverid(userId));
        }
        handleClose();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit checklist.");
      });
  };





  const current = questions[currentQuestionIndex];
  console.log("current", current?.questionType === "Add Text to Fill Out");
  return (
    <Modal show={show} onHide={handleClose} size="lg" centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>Fill Checklist</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {step === "question" ? (
          <div className="p-3 rounded-4 shadow bg-white">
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
              <div className="mb-2 fw-semibold text-dark">
                <i className="bi bi-patch-check-fill text-success me-2"></i>
                {current?.question}
                {current?.required && <span className="text-danger ms-2 fw-normal">(Required)</span>}
              </div>

              {current?.instruction && (
                <div className="mb-3 text-muted fst-italic small px-2">
                  <i className="bi bi-info-circle me-1 text-secondary"></i>
                  Instruction :{current.instruction}
                </div>
              )}


              <div className="mt-2">
                {current?.questionType === "Add Text to Fill Out" ? (
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type your answer here..."
                    value={selectedOptionId}
                    onChange={(e) => setSelectedOptionId(e.target.value)}
                  />
                ) : (
                  <div className="d-flex flex-wrap gap-2">
                    {current?.options?.map((option) => {
                      let selected = selectedOptionId === option._id;
                      let selectedClass = "";

                      if (selected) {
                        if (option.action === "correct") selectedClass = "selected-success";
                        else if (option.action === "wrong") selectedClass = "selected-danger";
                        else if (option.action === "warning") selectedClass = "selected-warning";
                        else selectedClass = "selected-secondary"; // fallback
                      }

                      return (
                        <button
                          key={option._id}
                          className={`btn btn-md w-100 option-btn ${selected ? selectedClass : ""}`}
                          onClick={() => handleOptionSelect(option._id)}
                        >
                          {option.choices}
                        </button>
                      );
                    })}
                  </div>
                )}
                {error && (
                  <div className="text-danger fw-semibold mt-2">
                    <i className="bi bi-exclamation-circle-fill me-1"></i>
                    {error}
                  </div>
                )}
              </div>

            </div>

            {current?.questionType !== "Add Text to Fill Out" && (
              <div className="mb-3">
                <label htmlFor="comments" className="form-label fw-bold mb-1">
                  Comments
                </label>
                <textarea
                  className="form-control rounded-3"
                  id="comments"
                  placeholder="Type here..."
                  rows="3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                ></textarea>
              </div>
            )}


            <div className="progress mb-3" style={{ height: "6px" }}>
              <div
                className="progress-bar bg-primary"
                role="progressbar"
                style={{
                  width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                }}
              ></div>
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
                className={`btn px-3 py-2 ${currentQuestionIndex === questions.length - 1 ? "btn-success" : "btn-primary"}`}
                onClick={handleNext}
                disabled={current?.required && !selectedOptionId}
              >
                {currentQuestionIndex === questions.length - 1 ? (
                  <>
                    Continue to Signature <i className="bi bi-pencil-square ms-1"></i>
                  </>
                ) : (
                  <>
                    Next <i className="bi bi-arrow-right ms-1"></i>
                  </>
                )}
              </button>

            </div>
          </div>
        ) : (
          <div className="text-center">
            <h5 className="mb-3">Signature Required</h5>
            <SignatureCanvas
              penColor="black"
              canvasProps={{ width: 500, height: 200, className: "signature-canvas border rounded" }}
              ref={sigCanvasRef}
            />
            <div className="mt-3 d-flex justify-content-center gap-3">
              <Button variant="secondary" onClick={handleClearSignature}>Clear</Button>
              <Button variant="success" onClick={handleSubmitChecklist}>Submit Checklist</Button>
            </div>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};


export default ChecklistModal;
