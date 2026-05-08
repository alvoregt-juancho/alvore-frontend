import React, { useEffect, useState } from "react";
import { Button, Card, Row, Col, Container, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchBranches } from "../../Redux/Slice/branchSlice";
import { fetchDrivers } from "../../Redux/Slice/DriverSlice";
import { fetchPositions } from "../../Redux/Slice/PositionSlice";
import { fetchDepartments } from "../../Redux/Slice/DepartmentSlice";
import { createChecklist, updateChecklist } from "../../Redux/Slice/CheckListSlice";
import Select from "react-select";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Link, useNavigate } from "react-router-dom";
import {
  FaList, FaChevronDown, FaRegFileAlt, FaImage, FaCamera,
  FaCalendarAlt, FaCrosshairs, FaPenFancy, FaTimes,
  FaCheckCircle, FaTimesCircle, FaExclamationCircle
} from "react-icons/fa";

const ChoiceTypes = ["correct", "wrong", "warning"];

const CreateChecklistPage = ({ editMode = false, checklistId = null, initialData = null }) => {
  const [checklistTitle, setChecklistTitle] = useState("");
  const [showValidation, setShowValidation] = useState(false);
  const [selectedBranches, setSelectedBranches] = useState([]);
  // const [Driver, setDriver] = useState([]);
  const [Departments, setDepartment] = useState([]);
  const [Positions, setPosition] = useState([]);
  const [selectedAnswerTypes, setSelectedAnswerTypes] = useState([]);
  const [answers, setAnswers] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { branches } = useSelector((state) => state.branches);
  const { Department } = useSelector((state) => state.Department);
  const { Position } = useSelector((state) => state.Position);
  console.log("Position", Position);
  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchPositions());
    dispatch(fetchDepartments());
  }, [dispatch]);

  console.log("Department?.map((d) => ({ value: d._id, label: d.departmentName }))", Department?.map((d) => ({ value: d._id, label: d.departmentName })));
  useEffect(() => {
    if (editMode && initialData) {
      setChecklistTitle(initialData.title);

      setSelectedBranches(
        initialData.branches.map((b) => ({
          value: b._id,
          label: b.branchName,
        }))
      );

      setDepartment(
        initialData.department.map((d) => ({
          value: d._id,
          label: d.departmentName,
        }))
      );

      setPosition(
        initialData.position.map((p) => ({
          value: p._id,
          label: p.positionName,
        }))
      );

      setAnswers(initialData.answers);
      setSelectedAnswerTypes(initialData.answers.map((a) => a.questionType));
    }
  }, [editMode, initialData]);

  const handleSaveChecklist = () => {
    if (!checklistTitle.trim()) {
      setShowValidation(true);
      return;
    }

    const payload = {
      title: checklistTitle,
      branches: selectedBranches.map((b) => b.value),
      department: Departments.map((d) => d.value),
      position: Positions.map((p) => p.value),
      answers,
    };



    if (editMode) {
      dispatch(updateChecklist({ id: checklistId, updatedData: payload }))
        .unwrap()
        .then(() => {
          alert("Checklist updated successfully!");
          navigate("/showcheaklistpage");
        })
        .catch(() => alert("Error updating checklist."));
    } else {
      dispatch(createChecklist(payload))
        .unwrap()
        .then(() => {
          alert("Checklist created successfully!");
          navigate("/showcheaklistpage");
        })
        .catch(() => alert("Error creating checklist."));
    }
  };


  const handleAddAnswerType = (formType) => {
    setSelectedAnswerTypes((prev) => [...prev, formType]);
    setAnswers((prev) => [...prev, {
      questionType: formType,
      question: '',
      required: false,
      instruction: '',
      options: [],
    }]);
  };

  const updateOption = (qIdx, oIdx, key, value) => {
    const updated = [...answers];
    updated[qIdx].options[oIdx][key] = value;
    setAnswers(updated);
  };

  const addOption = (qIdx) => {
    const updated = [...answers];
    updated[qIdx].options.push({ choices: "", action: "" });
    setAnswers(updated);
  };

  const removeOption = (qIdx, oIdx) => {
    const updated = [...answers];
    updated[qIdx].options.splice(oIdx, 1);
    setAnswers(updated);
  };

  const getIcon = (type, selectedType, qIdx, oIdx) => {
    const isSelected = type === selectedType;

    const baseStyle = {
      cursor: "pointer",
      fontSize: isSelected ? 70 : 50,
      margin: "5px",
      padding: "8px",
      borderRadius: "50%",
      transition: "all 0.2s ease-in-out",
      backgroundColor: isSelected ? "#e6f7ff" : "transparent",
      boxShadow: isSelected ? "0 0 10px rgba(0, 123, 255, 0.3)" : "none",
    };

    const props = {
      style: baseStyle,
      onClick: () => updateOption(qIdx, oIdx, "action", type),
    };

    switch (type) {
      case "correct":
        return <FaCheckCircle color="green" {...props} />;
      case "wrong":
        return <FaTimesCircle color="crimson" {...props} />;
      case "warning":
        return <FaExclamationCircle color="orange" {...props} />;
      default:
        return null;
    }
  };



  const renderOptions = (idx) => (
    <>
      {answers[idx].options.map((option, oIdx) => (
        <div key={oIdx} className="d-flex align-items-center mb-2">
          <Form.Control
            type="text"
            placeholder={`Option ${oIdx + 1}`}
            className="me-3"
            value={option.choices}
            onChange={(e) => updateOption(idx, oIdx, 'choices', e.target.value)}
          />
          {ChoiceTypes.map((type) => getIcon(type, option.action, idx, oIdx))}
          <Button variant="link" className="text-danger ms-2" onClick={() => removeOption(idx, oIdx)}>
            Remove
          </Button>
        </div>
      ))}
      <Button variant="outline-primary" size="sm" onClick={() => addOption(idx)}>
        Add Choice
      </Button>
    </>
  );

  const renderForm = (formType, idx) => {
    const answer = answers[idx];
    const showQuestion = formType !== 'Upload Image' && formType !== 'Take Picture';
    const showOptions = formType === 'Select Answer' || formType === 'Drop Down Answer';
    const showInstruction = formType === 'Drop Down Answer';
    const showImageSection = formType === 'Upload Image' || formType === 'Take Picture';
    const uploadImageSection = formType === 'Upload Image With Point To Select';
    return (
      <Form>
        {showQuestion && (
          <Form.Group>
            <Form.Label>Question</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter question"
              value={answer.question}
              onChange={(e) => {
                const updated = [...answers];
                updated[idx].question = e.target.value;
                setAnswers(updated);
              }}
            />
          </Form.Group>
        )}

        {showOptions && (
          <Form.Group className="mt-3">
            {renderOptions(idx)}
          </Form.Group>
        )}

        {showInstruction && (
          <Form.Group className="mt-3">
            <Form.Label>Instruction</Form.Label>
            <ReactQuill
              theme="snow"
              value={answer.instruction}
              onChange={(val) => {
                const updated = [...answers];
                updated[idx].instruction = val;
                setAnswers(updated);
              }}
            />
          </Form.Group>
        )}

        {showImageSection && (
          <>
            <Form.Group>
              <Form.Label>Question</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter question"
                value={answer.question}
                onChange={(e) => {
                  const updated = [...answers];
                  updated[idx].question = e.target.value;
                  setAnswers(updated);
                }}
              />
            </Form.Group>
            <Form.Group className="mt-3">
              <Form.Label>Instruction</Form.Label>
              <ReactQuill
                theme="snow"
                value={answer.instruction}
                onChange={(val) => {
                  const updated = [...answers];
                  updated[idx].instruction = val;
                  setAnswers(updated);
                }}
              />
            </Form.Group>
          </>
        )}

        {uploadImageSection && (
          <>
            <Form.Group className="mt-3">
              <Form.Label>Upload Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const updated = [...answers];
                  updated[idx].image = e.target.files[0];
                  setAnswers(updated);
                }}
              />
            </Form.Group>
            <p>This image will be sent in the checklist's `uploadedImages` field.</p>
            <Form.Group className="mt-3">
              <Form.Label>Instruction</Form.Label>
              <ReactQuill
                theme="snow"
                value={answer.instruction}
                onChange={(val) => {
                  const updated = [...answers];
                  updated[idx].instruction = val;
                  setAnswers(updated);
                }}
              />
            </Form.Group>
          </>
        )}
      </Form>
    );
  };

  const handleCancelAnswerType = (index) => {
    const updatedTypes = [...selectedAnswerTypes];
    const updatedAnswers = [...answers];
    updatedTypes.splice(index, 1);
    updatedAnswers.splice(index, 1);
    setSelectedAnswerTypes(updatedTypes);
    setAnswers(updatedAnswers);
  };

  return (
    <Container className="py-4">
      <div className="mybg text-white rounded d-flex justify-content-between align-items-center p-4 mb-4">
        <div>
          <h5 className="fw-bold mb-2">🌟 ADMINISTRATION PANEL</h5>
          <p className="mb-0">
            Designed For Administrators Or Management Users Who Require <br />
            Comprehensive Access To Monitor, Manage And Control Various Aspects Of The System.
          </p>
        </div>
      </div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Create New Checklist</h5>
        <Link to="/showcheaklistpage">
          <Button variant="primary">View Checklists</Button>
        </Link>
      </div>

      <Row>
        <Col md={8}>
          <Card className="mb-3">
            <Card.Body>
              <Form.Group>
                <Form.Label>Checklist Title *</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter checklist title"
                  value={checklistTitle}
                  onChange={(e) => setChecklistTitle(e.target.value)}
                  isInvalid={showValidation && !checklistTitle.trim()}
                />
              </Form.Group>



              <Form.Group className="mt-3">
                <Form.Label>Select Branches</Form.Label>
                <Select
                  isMulti
                  options={branches.map((b) => ({ value: b._id, label: b.branchName }))}
                  value={selectedBranches}
                  onChange={setSelectedBranches}
                />
              </Form.Group>
            
              <Form.Group className="mt-3">
                <Form.Label>Select Department</Form.Label>
                <Select
                  isMulti
                  options={Department?.map((d) => ({
                    value: d._id,
                    label: d.departmentName
                  }))}
                  value={Departments}
                  onChange={(selected) => setDepartment(selected || [])}
                />
              </Form.Group>

              <Form.Group className="mt-3">
                <Form.Label>Select Positions</Form.Label>
                <Select
                  isMulti
                  options={Position?.map((p) => ({
                    value: p._id,
                    label: p.positionName
                  }))}
                  value={Positions}
                  onChange={(selected) => setPosition(selected || [])}
                />
              </Form.Group>


            </Card.Body>
          </Card>

          {selectedAnswerTypes.map((type, idx) => (
            <Card className="mb-3" key={idx}>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <Form.Check
                    type="checkbox"
                    checked={answers[idx]?.required || false}
                    onChange={(e) => {
                      const updated = [...answers];
                      updated[idx].required = e.target.checked;
                      setAnswers(updated);
                    }}
                    label="Required"
                  />
                  <Button variant="danger" size="sm" onClick={() => handleCancelAnswerType(idx)}>
                    <FaTimes />{selectedAnswerTypes[idx]}
                  </Button>
                </div>
                {renderForm(type, idx)}
              </Card.Body>
            </Card>
          ))}
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body>
              <h6 className="fw-bold">Answer Types</h6>
              {["Select Answer", "Drop Down Answer", "Add Text to Fill Out",
                "Upload Image", "Take Picture", "Select Date",
                "Upload Image With Point To Select", "Signature"]
                .map((label, idx) => (
                  <div key={idx} className="d-flex justify-content-between align-items-center mb-2">
                    <span>{label}</span>
                    <Button variant="outline-secondary" size="sm" onClick={() => handleAddAnswerType(label)}>
                      Add
                    </Button>
                  </div>
                ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="d-flex justify-content-end mt-4">
        <Button variant="primary" onClick={handleSaveChecklist}>Save Checklist</Button>
      </div>
    </Container>
  );
};

export default CreateChecklistPage;
