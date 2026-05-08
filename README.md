# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh











import React, { useEffect, useState } from "react";
import { Button, Card, Row, Col, Container, ListGroup, Tab, Form, Table, Pagination, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../Redux/Slice/CategoriesSlice";
import { fetchBranches } from "../../Redux/Slice/branchSlice"
import Select from "react-select";
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css';

import {
  FaList,
  FaChevronDown,
  FaRegFileAlt,
  FaImage,
  FaCamera,
  FaCalendarAlt,
  FaCrosshairs,
  FaPenFancy,
  FaCross,
  FaTimes,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
} from "react-icons/fa";

const ChoiceTypes = ["correct", "wrong", "warning", "na"];

const Cheaklist = () => {
  const [activeTab, setActiveTab] = useState("none");
  const [checklistTitle, setChecklistTitle] = useState("");
  const [showValidation, setShowValidation] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedAnswerTypes, setSelectedAnswerTypes] = useState([]);
  const [instruction, setInstruction] = useState('');

  const [options, setOptions] = useState([
    // { text: "", type: "correct" } // default option
  ]);

  const addOption = () => {
    setOptions([...options, { text: "", type: "" }]);
  };

  const updateOptionText = (index, newText) => {
    const newOptions = [...options];
    newOptions[index].text = newText;
    setOptions(newOptions);
  };

  const updateOptionTypes = (index, newType) => {
    const newOptions = [...options];
    newOptions[index].type = newType;
    setOptions(newOptions);
  };

  const removeOption = (index) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  // const getIcon = (type, selectedType, index) => {
  //   const isSelected = type === selectedType;
  //   const commonProps = {
  //     size: 24,
  //     role: "button",
  //     className: `mx-1 ${isSelected ? "bg-light p-1 rounded-circle" : ""}`,
  //     onClick: () => updateOptionTypes(index, type),
  //   };

  //   switch (type) {
  //     case "correct":
  //       return <FaCheckCircle color="green" {...commonProps} />;
  //     case "wrong":
  //       return <FaTimesCircle color="red" {...commonProps} />;
  //     case "warning":
  //       return <FaExclamationCircle color="orange" {...commonProps} />;
  //     case "na":
  //       return <span
  //         {...commonProps}
  //         className={`mx-1 fw-bold ${isSelected ? "bg-light p-1 rounded" : ""}`}
  //         style={{ color: "purple", cursor: "pointer" }}
  //       >
  //         N/A
  //       </span>;
  //     default:
  //       return null;
  //   }
  // };

  const getIcon = (type, selectedType, index) => {
    const isSelected = type === selectedType;
    const baseSize = 32;
    const selectedSize = 48;

    const iconStyle = {
      cursor: "pointer",
      fontSize: isSelected ? selectedSize : baseSize,
      lineHeight: 1,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      backgroundColor: isSelected ? "#f0f0f0" : "transparent",
      padding: "4px",
      transition: "all 0.2s ease-in-out"
    };

    const commonProps = {
      style: iconStyle,
      onClick: () => updateOptionTypes(index, type),
    };

    switch (type) {
      case "correct":
        return <FaCheckCircle color="green" {...commonProps} />;
      case "wrong":
        return <FaTimesCircle color="red" {...commonProps} />;
      case "warning":
        return <FaExclamationCircle color="orange" {...commonProps} />;
      case "na":
        return (
          <span
            {...commonProps}
            className="fw-bold"
            style={{
              ...iconStyle,
              color: "purple",
              fontSize: isSelected ? "1.5rem" : "1rem",
            }}
          >
            N/A
          </span>
        );
      default:
        return null;
    }
  };



  const getIconForFormType = (type) => {
    switch (type) {
      case 'Select Answer':
        return <FaList />;
      case 'Drop Down Answer':
        return <FaChevronDown />;
      case 'Fill In Space (Text)':
        return <FaRegFileAlt />;
      case 'Upload Image':
        return <FaImage />;
      case 'Take Picture':
        return <FaCamera />;
      case 'Select Date':
        return <FaCalendarAlt />;
      case 'Upload Image With Point To Select':
        return <FaCrosshairs />;
      case 'Signature':
        return <FaPenFancy />;
      default:
        return null;
    }
  };


  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBranches());
  }, [dispatch]);

  const { branches } = useSelector((state) => state.branches);
  const { categories } = useSelector((state) => state.categories);

  const handleSaveChecklist = () => {
    if (!checklistTitle.trim()) {
      setShowValidation(true);
      return;
    }
    // Save logic here
    setShowValidation(false);
    setActiveTab("none");
  };

  const handleAddAnswerType = (formType) => {
    setSelectedAnswerTypes([...selectedAnswerTypes, formType]); // Allow duplicates
  };

  const handleCancelAnswerType = (index) => {
    const updatedAnswerTypes = [...selectedAnswerTypes];
    updatedAnswerTypes.splice(index, 1); // Remove the selected form type by index
    setSelectedAnswerTypes(updatedAnswerTypes);
  };

 

  return (
    <Container fluid className="bg-light min-vh-100 p-3">
      <Card className="mb-4 shadow-sm">
        <Card.Body className="d-flex align-items-center justify-content-between mybg text-white rounded">
          <div>
            <h5 className="fw-bold mb-1">🌟 ADMINISTRATION PANEL</h5>
            <p className="mb-0 small">
              Designed For Administrators Or Management Users Who Require
              Comprehensive Access To Monitor, Manage And Control Various
              Aspects Of The System.
            </p>
          </div>
        </Card.Body>
      </Card>

      <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        <Row>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5><strong>New Inspection Items</strong></h5>
            <div className="d-flex gap-2">
              {activeTab === "create" ? (
                <>
                  <Button variant="primary" onClick={handleSaveChecklist}>Save Checklist</Button>
                </>
              ) : activeTab === "checklists" ? (
                <Button variant="outline-danger" onClick={() => setActiveTab("none")}>Hide Checklists</Button>
              ) : (
                <>
                  <Button variant="outline-secondary" onClick={() => setActiveTab("checklists")}>Show Checklists</Button>
                  <Button variant="outline-secondary" onClick={() => setActiveTab("create")}>Create New Checklist</Button>
                </>
              )}
            </div>
          </div>
        </Row>

        <Tab.Content>
          <Tab.Pane eventKey="create">
            <Row className="g-3" style={{ minHeight: "500px" }}>
              {showValidation && (
                <Col md={12}>
                  <Alert variant="danger" className="border border-danger">
                    Please fill in all required fields before saving the checklist.
                  </Alert>
                </Col>
              )}
              <Col md={8}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <h5 className="fw-bold mb-3">Create Checklist</h5>
                    <Form.Group className="mb-3">
                      <Form.Label>Checklist Title *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter the checklist title"
                        value={checklistTitle}
                        onChange={(e) => setChecklistTitle(e.target.value)}
                        isInvalid={showValidation && !checklistTitle.trim()}
                      />
                      {showValidation && !checklistTitle.trim() && (
                        <Form.Control.Feedback type="invalid">
                          This field is required
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Select Unit Categories</Form.Label>
                      <Select
                        isMulti
                        options={categories.map((cat) => ({
                          value: cat._id,
                          label: cat.categoryname
                        }))}
                        value={selectedCategories}
                        onChange={setSelectedCategories}
                        getOptionLabel={(e) => e.label}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Select Branches</Form.Label>
                      <Select
                        isMulti
                        options={branches.map((branch) => ({
                          value: branch._id,
                          label: branch.branchName
                        }))}
                        value={selectedBranches}
                        onChange={setSelectedBranches}
                        getOptionLabel={(e) => e.label}
                      />
                    </Form.Group>

                    <Card className="shadow-sm">
                      <Card.Body>
                        {selectedAnswerTypes.map((formType, idx) => (


                          <div key={idx} className="card p-4 shadow-sm rounded mb-3">
                            {/* Header */}
                            <div className="d-flex justify-content-between align-items-center mb-3">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`requiredCheck-${idx}`}
                                />
                                <label className="form-check-label" htmlFor={`requiredCheck-${idx}`}>
                                  Required
                                </label>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <div className="d-flex align-items-center gap-1 text-muted">
                                  {getIconForFormType(formType)}
                                  {formType == 'Select Answer' && <span>mcqs</span>}
                                  {formType == 'Drop Down Answer' && <span>dropdown</span>}
                                  {formType == 'Fill In Space (Text)' && <span>text</span>}
                                  {formType == 'Upload Image' && <span>image</span>}
                                  {formType == 'Take Picture' && <span>takepicture</span>}
                                  {/* <span>{formType.toLowerCase()}</span> */}
                                </div>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => handleCancelAnswerType(idx)}
                                >
                                  <FaTimes />
                                </Button>
                              </div>
                            </div>

                            {/* Body based on type */}
                            {renderForm(formType)}
                          </div>

                        ))}
                      </Card.Body>
                    </Card>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <h5 className="fw-bold mb-3">Answer Types</h5>
                    <ListGroup variant="flush">
                      {[
                        { icon: <FaList />, label: 'Select Answer' },
                        { icon: <FaChevronDown />, label: 'Drop Down Answer' },
                        { icon: <FaRegFileAlt />, label: 'Fill In Space (Text)' },
                        { icon: <FaImage />, label: 'Upload Image' },
                        { icon: <FaCamera />, label: 'Take Picture' },
                        { icon: <FaCalendarAlt />, label: 'Select Date' },
                        { icon: <FaCrosshairs />, label: 'Upload Image With Point To Select' },
                        { icon: <FaPenFancy />, label: 'Signature' },
                      ].map((item, idx) => (
                        <ListGroup.Item key={idx} className="d-flex justify-content-between align-items-center">
                          <span>{item.icon} <span className="ms-2">{item.label}</span></span>
                          <Button variant="link" className="text-decoration-none" onClick={() => handleAddAnswerType(item.label)}>Add</Button>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>


            </Row>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </Container>
  );
};

export default Cheaklist;


\



















<!doctype html>
<html lang="en">

<head s>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
  body > .goog-te-banner-frame.skiptranslate {
  display: none !important;
}
html {
  margin-top: 0px !important;
}

  </style>

  <!-- link-bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM"
    crossorigin="anonymous"></script>
  <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.9.2/dist/umd/popper.min.js"
    integrity="sha384-IQsoLXl5PILFhosVNubq5LC7Qb9DXgDA9i+tQ8Zj3iwWAwPtgFTxbJ8NT4GN1R8p"
    crossorigin="anonymous"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.min.js"
    integrity="sha384-cVKIPhGWiC2Al4u+LWgxfKTRIcfu0JTxR+EQDz/bgldoEyl4H0zUF0QKbrJ0EcQF"
    crossorigin="anonymous"></script>

  <!-- link-fontawesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">

  <!-- link-other -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" defer></script>

  <title>Alvore</title>
</head>

<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
  <script>
    window.addEventListener('load', () => {
      const interval = setInterval(() => {
        const gtBannerFrame = document.querySelector('iframe.goog-te-banner-frame.skiptranslate');
        if (gtBannerFrame) {
          gtBannerFrame.style.display = 'none';
          document.body.style.top = '0px';
          clearInterval(interval);
        }
      }, 100);
    });
  </script>


</body>

</html>
















































    