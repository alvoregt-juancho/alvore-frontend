// components/ChecklistModal.js
import React, { useState, useEffect, useRef } from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import QuestionCard from "./QuestionCard";
import SignatureStep from "./SignatureStep";
import { fillChecklist, fetchAllChecklists, DeleteFillChecklist, fetchFillChecklistByDriverId } from "../../Redux/Slice/CheckListSlice";
import "./ChecklistModal.css";
import { apiUrl } from "../../utilities/config"
import Loader from "../../LayOut/Loader";

const ChecklistModal = ({ show, handleClose, checklist }) => {
  const dispatch = useDispatch();
  const sigCanvasRef = useRef();

  const questions = checklist?.answers || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState("question");
  const [answers, setAnswers] = useState([]);
  const [signatureData, setSignatureData] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!show) {
      setCurrentIndex(0);
      setAnswers([]);
      setStep("question");
      setSignatureData("");
      sigCanvasRef.current?.clear();
    }
  }, [show]);

  const handleSaveAnswer = (answer) => {
    const updated = [...answers];
    updated[currentIndex] = {
      questionId: questions[currentIndex]._id,
      answerId: answer.answerId || null,
      answer: answer.answer, // Could be string OR File
      comment: answer.comment || "",
    };

    setAnswers(updated);
  };


  const handleNext = (answer) => {
    handleSaveAnswer(answer);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setStep("signature");
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };



  const handleSubmit = async () => {
    if (sigCanvasRef.current?.isEmpty()) {
      alert("Please sign before submitting.");
      return;
    }

    setLoading(true); // 🔵 Start Loader

    const signature = sigCanvasRef.current.toDataURL("image/png");
    setSignatureData(signature);
    const formData = new FormData();
    const branchId = localStorage.getItem("branchId") || checklist?.branches[0]?._id;
    const routeId = localStorage.getItem("routeId");

    formData.append("checklistId", checklist._id);
    if (branchId) formData.append("BranchId", branchId);
    formData.append("driverId", localStorage.getItem("userId"));
    if (routeId) formData.append("routeId", routeId);
    formData.append("signature", signature);

    const finalAnswers = [];
    let imageIndex = 0;

    answers.forEach((ans) => {
      if (Array.isArray(ans.answer) && ans.answer[0] instanceof File) {
        const ids = [];
        ans.answer.forEach((img) => {
          const imageId = `img${imageIndex}`;
          formData.append("images", img);
          formData.append("imageIds", imageId);
          ids.push(imageId);
          imageIndex++;
        });

        finalAnswers.push({
          questionId: ans.questionId,
          answerId: ans.answerId,
          answer: `__image__${ids.join(",")}`,
          answerComment: ans.comment,
        });
      } else if (ans.answer instanceof File) {
        const imageId = `img${imageIndex}`;
        formData.append("images", ans.answer);
        formData.append("imageIds", imageId);
        finalAnswers.push({
          questionId: ans.questionId,
          answerId: ans.answerId,
          answer: `__image__${imageId}`,
          answerComment: ans.comment,
        });
        imageIndex++;
      } else {
        finalAnswers.push({
          questionId: ans.questionId,
          answerId: ans.answerId,
          answer: ans.answer,
          answerComment: ans.comment,
        });
      }
    });

    formData.append("answers", JSON.stringify(finalAnswers));

    try {
      const res = await fetch(`${apiUrl}/fillchecklist`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.message === "Checklist already filled by this driver") {
        alert("You have already filled this checklist.");
      } else {
        alert("Checklist submitted successfully!");
      }

      dispatch(fetchAllChecklists());
      dispatch(fetchFillChecklistByDriverId());
      handleClose();
    } catch (err) {
      console.error("Submit failed", err);
      alert("Failed to submit checklist.");
    } finally {
      setLoading(false); // 🔴 Stop Loader
    }
  };



  return (
    <Modal show={show} onHide={handleClose} size="lg" centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>Fill Checklist</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <Loader />
        ) : step === "question" ? (
          <QuestionCard
            key={questions[currentIndex]?._id}
            question={questions[currentIndex]}
            index={currentIndex}
            total={questions.length}
            title={checklist?.title}
            savedAnswer={answers[currentIndex]}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        ) : (
          <SignatureStep
            sigCanvasRef={sigCanvasRef}
            onClear={() => sigCanvasRef.current.clear()}
            onSubmit={handleSubmit}
          />
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} disabled={loading}>
          Close
        </Button>
      </Modal.Footer>

    </Modal>
  );
};

export default ChecklistModal;

