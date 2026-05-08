import React, { useEffect, useState } from "react";
import { Button, Card, Row, Col, Container, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchBranches } from "../../Redux/Slice/branchSlice";
import { getdriverByBranch } from "../../Redux/Slice/DriverSlice";
import { fetchPositions } from "../../Redux/Slice/PositionSlice";
import { fetchDepartments } from "../../Redux/Slice/DepartmentSlice";
import { fetchRoute } from "../../Redux/Slice/RouteSlice";
import { fetchVehicles } from "../../Redux/Slice/VehicleSlice"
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
import Loader from "../../LayOut/Loader"
const ChoiceTypes = ["correct", "wrong", "warning", "na"];

const CreateChecklistPage = ({ editMode = false, checklistId = null, initialData = null }) => {
  const [checklistTitle, setChecklistTitle] = useState("");
  const [showValidation, setShowValidation] = useState(false);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [Departments, setDepartment] = useState([]);
  const [Positions, setPosition] = useState([]);
  const [Routes, setRoutes] = useState([]);
  const [EUnit, setEUnit] = useState([]);
  const [selectedAnswerTypes, setSelectedAnswerTypes] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const driver = useSelector((state) => state.drivers.getdriverByBranch || []);
  const { branches } = useSelector((state) => state.branches);
  const { Department } = useSelector((state) => state.Department);
  const { Position } = useSelector((state) => state.Position);
  const routes = useSelector((state) => state.routes.routes || []);
  const { vehicles } = useSelector((state) => state.vehicles);

  console.log("vehicles", vehicles);
  console.log("routes", routes);
  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchPositions());
    dispatch(fetchDepartments());
    // dispatch(fetchRoute());
    // dispatch(fetchVehicles());
  }, [dispatch]);

  useEffect(() => {
    const branchIds = selectedBranches.map(b => b.value);
    if (branchIds.length > 0) {
      dispatch(getdriverByBranch({ branchIds }));
    }
  }, [selectedBranches, dispatch]);

  useEffect(() => {
    if (editMode && initialData) {
      setChecklistTitle(initialData.title);
      setSelectedBranches(initialData.branches.map(b => ({ value: b._id, label: b.branchName })));
      setDepartment(initialData.Department.map(b => ({ value: b._id, label: b.departmentName })));
      setPosition(initialData.Position.map(b => ({ value: b._id, label: b.positionName })));

      const clonedAnswers = initialData.answers.map((a) => ({
        questionType: a.questionType,
        question: a.question,
        required: a.required || false,
        instruction: a.instruction || '',
        options: a.options ? a.options.map(o => ({ ...o })) : [],
        image: null,
        addCommentEnabled: a.addCommentEnabled || false,
        comment: a.comment || ''
      }));

      setAnswers(clonedAnswers);
      setSelectedAnswerTypes(clonedAnswers.map(a => a.questionType));
    }


  }, [editMode, initialData]);
  console.log("Department", Departments);
  const handleSaveChecklist = () => {
    const isValid =
      checklistTitle.trim() &&
      selectedBranches.length > 0 &&
      Departments.length > 0 &&
      Positions.length > 0 &&
      answers.length > 0 &&
      answers.every((a) => a.question?.trim());

    if (!isValid) {
      setShowValidation(true);
      alert("Please fill all required fields and add at least one question.");
      return;
    }

    const formData = new FormData();
    formData.append("title", checklistTitle);
    formData.append("created_by", localStorage.getItem("userId"));
    formData.append("branches", JSON.stringify(selectedBranches.map((b) => b.value)));
    formData.append("department", JSON.stringify(Departments.map((b) => b.value)));
    formData.append("position", JSON.stringify(Positions.map((b) => b.value)));
    // formData.append("routes", JSON.stringify(Routes.map((b) => b.value)));
    // formData.append("economicUnit", JSON.stringify(EUnit.map((b) => b.value)));

    const imageFiles = [];
    const processedAnswers = answers.map((ans) => {
      if (ans.questionType === "Upload Image With Point To Select" && ans.image instanceof File) {
        imageFiles.push(ans.image);
      }

      const { image, ...rest } = ans;
      return {
        ...rest,
        addCommentEnabled: ans.addCommentEnabled || false,
        comment: typeof ans.comment === 'string' ? ans.comment : '',
      };
    });

    imageFiles.forEach((file) => {
      formData.append("images", file);
    });

    formData.append("answers", JSON.stringify(processedAnswers));

    const action = editMode
      ? updateChecklist({ id: checklistId, data: formData })
      : createChecklist(formData);

    setLoading(true); // 🔵 Show loader

    dispatch(action)
      .unwrap()
      .then(() => {
        alert(`Checklist ${editMode ? "updated" : "created"} successfully!`);
        navigate("/showcheaklistpage");
      })
      .catch(() => alert(`Error ${editMode ? "updating" : "creating"} checklist.`))
      .finally(() => setLoading(false)); // 🔴 Hide loader
  };



  const handleAddAnswerType = (formType) => {
    setSelectedAnswerTypes((prev) => [...prev, formType]);
    setAnswers((prev) => [...prev, {
      questionType: formType,
      question: '',
      required: false,
      instruction: '',
      options: [],
      addCommentEnabled: false, // ✅ checkbox ke liye
      comment: '' // ✅ textarea ke liye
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
      case "correct": return <FaCheckCircle color="green" {...props} />;
      case "wrong": return <FaTimesCircle color="crimson" {...props} />;
      case "warning": return <FaExclamationCircle color="orange" {...props} />;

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
            required
          />
          {ChoiceTypes.map((type) => getIcon(type, option.action, idx, oIdx))}
          <Button variant="link" className="text-danger ms-2" onClick={() => removeOption(idx, oIdx)}>Remove</Button>
        </div>
      ))}
      <Button variant="outline-primary" size="sm" onClick={() => addOption(idx)}>Add Choice</Button>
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
            <Form.Label>Question <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter question"
              value={answer.question}
              onChange={(e) => {
                const updated = [...answers];
                updated[idx].question = e.target.value;
                setAnswers(updated);
              }}
              required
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
                const updated = answers.map((item, index) =>
                  index === idx ? { ...item, instruction: val } : item
                );
                setAnswers(updated);
              }}
            />
          </Form.Group>
        )}
        {showImageSection && (
          <>
            <Form.Group>
              <Form.Label>Question <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter question"
                value={answer.question}
                onChange={(e) => {
                  const updated = [...answers];
                  const clonedAnswer = { ...updated[idx] };
                  clonedAnswer.question = e.target.value;
                  updated[idx] = clonedAnswer;
                  setAnswers(updated);
                }}
                required
              />
            </Form.Group>

            <Form.Group className="mt-3">
              <Form.Label>Instruction</Form.Label>
              <ReactQuill
                theme="snow"
                value={answer.instruction}
                onChange={(val) => {
                  const updated = [...answers];
                  const clonedAnswer = { ...updated[idx] };
                  clonedAnswer.instruction = val;
                  updated[idx] = clonedAnswer;
                  setAnswers(updated);
                }}
              />
            </Form.Group>
          </>
        )}


        {uploadImageSection && (
          <>
            <Form.Group className="mt-3">
              <Form.Label>Upload Image <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const updated = [...answers];
                  updated[idx].image = e.target.files[0];
                  setAnswers(updated);
                }}
                required
              />
            </Form.Group>
            <p>This image will be sent in the checklist's `uploadedImages` field.</p>
            <Form.Group className="mt-3">
              <Form.Label>Instruction</Form.Label>
              <ReactQuill
                theme="snow"
                value={answer.instruction}
                onChange={(val) => {
                  const updated = answers.map((item, index) =>
                    index === idx ? { ...item, instruction: val } : item
                  );
                  setAnswers(updated);
                }}
              />
            </Form.Group>
          </>
        )}

        {(formType === "Select Answer" || formType === "Drop Down Answer" || formType === "Upload Image" || formType === "Take Picture" || formType === "Upload Image With Point To Select") && (
          <Form.Check
            type="checkbox"
            className="mt-3"
            label="Add comment space"
            checked={answer.addCommentEnabled}
            onChange={(e) => {
              const updated = [...answers];
              updated[idx].addCommentEnabled = e.target.checked;
              if (!e.target.checked) updated[idx].comment = '';
              setAnswers(updated);
            }}
          />





        )}
        {answer.addCommentEnabled && (
          <Form.Group className="mt-3">
            <Form.Label>Comments:</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter your comments"
              value={answer.comment}
              onChange={(e) => {
                const updated = [...answers];
                updated[idx].comment = e.target.value;
                setAnswers(updated);
              }}
            />
          </Form.Group>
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
  if (loading) return <Loader />;

  return (
    <Container className="py-4">
      <div className="mybg text-white rounded d-flex justify-content-between align-items-center p-4 mb-4">
        <div>
          <h5 className="fw-bold mb-2">🌟 ADMINISTRATION PANEL</h5>
          <p className="mb-0">Designed For Administrators Or Management Users Who Require <br /> Comprehensive Access To Monitor, Manage And Control Various Aspects Of The System.</p>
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
              {/* Checklist Title */}
              <Form.Group>
                <Form.Label>Checklist Title <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter checklist title"
                  value={checklistTitle}
                  onChange={(e) => setChecklistTitle(e.target.value)}
                  isInvalid={showValidation && !checklistTitle.trim()}
                  required
                />
              </Form.Group>

              {/* Branches */}
              <Form.Group className="mt-3">
                <Form.Label>Select Branches <span className="text-danger"> * </span></Form.Label>
                <Select
                  isMulti
                  options={branches.map((b) => ({ value: b._id, label: b.branchName }))}
                  value={selectedBranches}
                  onChange={setSelectedBranches}
                  className={showValidation && selectedBranches.length === 0 ? "is-invalid" : ""}
                />
                {showValidation && selectedBranches.length === 0 && (
                  <div className="invalid-feedback d-block">Please select at least one branch</div>
                )}
              </Form.Group>

              {/* Departments */}
              <Form.Group className="mt-3">
                <Form.Label>Select Department <span className="text-danger"> *</span></Form.Label>
                <Select
                  isMulti
                  options={Department?.map((d) => ({ value: d._id, label: d.departmentName }))}
                  value={Departments}
                  onChange={setDepartment}
                  className={showValidation && Departments.length === 0 ? "is-invalid" : ""}
                />
                {showValidation && Departments.length === 0 && (
                  <div className="invalid-feedback d-block">Please select at least one department</div>
                )}
              </Form.Group>

              {/* Positions */}
              <Form.Group className="mt-3">
                <Form.Label>Select Positions <span className="text-danger">*</span></Form.Label>
                <Select
                  isMulti
                  options={Position?.map((d) => ({ value: d._id, label: d.positionName }))}
                  value={Positions}
                  onChange={setPosition}
                  className={showValidation && Positions.length === 0 ? "is-invalid" : ""}
                />
                {showValidation && Positions.length === 0 && (
                  <div className="invalid-feedback d-block">Please select at least one position</div>
                )}
              </Form.Group>

              {/* <Form.Group className="mt-3">
                <Form.Label>Select Routes <span className="text-danger"> *</span></Form.Label>
                <Select
                  isMulti
                  options={routes?.map((d) => ({ value: d._id, label: d.routeNumber }))}
                  value={Routes}
                  onChange={setRoutes}
                />

              </Form.Group>

              <Form.Group className="mt-3">
                <Form.Label>Select Economic Unit <span className="text-danger">*</span></Form.Label>
                <Select
                  isMulti
                  options={vehicles?.map((d) => ({ value: d._id, label: d.economicNumber }))}
                  value={EUnit}
                  onChange={setEUnit}
                />

              </Form.Group> */}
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
              {["Select Answer", "Drop Down Answer", "Add Text to Fill Out", "Upload Image", "Take Picture", "Select Date", "Upload Image With Point To Select"].map((label, idx) => (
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