import React, { useEffect, useState } from "react";
import { Table, Modal, Button, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchFillChecklistByDriverId, DeleteFillChecklist } from "../../Redux/Slice/CheckListSlice";
import "bootstrap/dist/css/bootstrap.min.css";
import moment from "moment"; // for formatting date

const FilledChecklistTable = () => {
  const dispatch = useDispatch();
  const [selectedChecklist, setSelectedChecklist] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const { checklistperroute, loading, error } = useSelector(
    (state) => state.checklist
  );
  console.log("checklistperroute", checklistperroute);

  useEffect(() => {
    dispatch(fetchFillChecklistByDriverId());
  }, [dispatch]);
  const [previewImage, setPreviewImage] = useState(null);

  const handleImageClick = (imgUrl) => {
    setPreviewImage(imgUrl);
  };

  const handleDownload = (imgUrl) => {
    const image = new Image();
    image.crossOrigin = "anonymous"; // important for CORS
    image.src = imgUrl;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0);

      const dataURL = canvas.toDataURL("image/jpeg");

      const link = document.createElement("a");
      link.href = dataURL;
      link.download = "downloaded-image.jpg";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    image.onerror = () => {
      alert("Image download failed. Try opening the image in a new tab and saving it manually.");
    };
  };


  const handleViewDetails = (checklist) => {
    console.log("checklistchecklistchecklistchecklist", checklist);
    setSelectedChecklist(checklist);
    console.log("Selected Checklist:", checklist);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedChecklist(null);
  };
  const handleDelete = async (checklist) => {
    setSelectedChecklist(checklist);
    console.log("Selected Checklist:", checklist.fillId);
    const id = checklist.fillId
    dispatch(DeleteFillChecklist(id))
    await dispatch(fetchFillChecklistByDriverId());

  };
  console.log("selectedChecklist", selectedChecklist);
  return (
    <div className="p-4">
      <h4 className="fw-bold mb-3">All Filled Checklists</h4>

      {loading && <p className="text-center">Loading...</p>}

      {!loading && checklistperroute.length > 0 ? (
        <Table striped bordered hover responsive>
          <thead className="text-center">
            <tr>
              <th>#</th>
              <th>Checklist Title</th>
              <th>Username</th>
              <th>Branch</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {checklistperroute.map((item, idx) => (

              <tr key={item._id}>
                <td>{idx + 1}</td>
                <td>{item?.checklistTitle}</td>
                <td>{item?.driver}</td>
                <td>{item?.branch}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>
                  <Button
                    variant="info"
                    size="sm"
                    onClick={() => handleViewDetails(item)}
                  >
                    View Details
                  </Button>
                  <Button
                    className="mx-2"
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        !loading && <p className="text-center">No checklists found.</p>
      )}

      {/* Modal for detailed view */}
      <Modal show={showModal} onHide={handleClose} size="xl" centered>
        <Modal.Header closeButton className="bg-light">
          <Modal.Title className="fw-bold">📝 Checklist Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedChecklist && (
            <>
              {/* Questions Table */}
              <Table striped bordered hover responsive className="mt-2 text-center">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Question</th>
                    <th>Type</th>
                    <th>Required</th>
                    <th>Selected Answer</th>
                    <th>Action</th>
                    <th>Comment</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedChecklist.answers?.map((item, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td className="text-start">{item.question}</td>
                      <td>{item.type}</td>
                      <td>{item.required ? "Yes" : "No"}</td>
                      <td>
                        {Array.isArray(item.selectedAnswer?.value) ? (
                          <div className="d-flex flex-wrap gap-2 justify-content-center">
                            {item.selectedAnswer.value.map((imgUrl, i) => (
                              <div
                                key={i}
                                className="position-relative"
                                style={{ cursor: "pointer" }}
                              >
                                <img
                                  src={imgUrl}
                                  alt={`img-${i}`}
                                  onClick={() => handleImageClick(imgUrl)}
                                  style={{
                                    width: "60px",
                                    height: "60px",
                                    objectFit: "cover",
                                    borderRadius: "4px",
                                    border: "1px solid #ddd",
                                    transition: "0.3s",
                                  }}
                                />

                              </div>
                            ))}
                          </div>
                        ) : typeof item.selectedAnswer?.value === "string" &&
                          item.selectedAnswer?.value.includes("cloudinary") ? (
                          <div className="position-relative d-inline-block">
                            <img
                              src={item.selectedAnswer.value}
                              alt="answer-img"
                              onClick={() => handleImageClick(item.selectedAnswer.value)}
                              style={{
                                width: "60px",
                                height: "60px",
                                objectFit: "cover",
                                borderRadius: "4px",
                                border: "1px solid #ddd",
                                cursor: "pointer",
                              }}
                            />

                          </div>
                        ) : (
                          item.selectedAnswer?.value || "-"
                        )}
                      </td>
                      <td>
                        <span
                          className={`badge ${item.selectedAnswer?.action === "correct"
                            ? "bg-success"
                            : item.selectedAnswer?.action === "wrong"
                              ? "bg-danger"
                              : item.selectedAnswer?.action === "warning"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                        >
                          {item.selectedAnswer?.action || "-"}
                        </span>
                      </td>
                      <td>{item.answerComment || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Checklist Info */}
              <Row className="mt-4">
                <Col md={6}>
                  <div><strong>📋 Checklist Title:</strong> {selectedChecklist?.checklistTitle}</div>
                  <div><strong>🚚 Driver:</strong> {selectedChecklist?.driver}</div>
                  <div><strong>🏢 Branch:</strong> {selectedChecklist?.branch}</div>
                  <div><strong>🕒 Created At:</strong> {moment(selectedChecklist?.createdAt).format("DD MMM YYYY, hh:mm A")}</div>
                </Col>

                <Col md={6} className="text-center mt-3 mt-md-0">
                  {selectedChecklist?.signature && (
                    <>
                      <p className="fw-semibold">✍️ Signature:</p>
                      <img
                        src={selectedChecklist.signature}
                        alt="signature"
                        style={{
                          maxWidth: "350px",
                          maxHeight: "200px",
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                        }}
                      />
                    </>
                  )}
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Image Preview Modal */}
      <Modal show={!!previewImage} onHide={() => setPreviewImage(null)} centered size="lg">
        <Modal.Body className="text-center p-4">
          <img
            src={previewImage}
            alt="preview"
            className="img-fluid"
            style={{ maxHeight: "500px", borderRadius: "10px" }}
          />
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button variant="primary" onClick={() => handleDownload(previewImage)}>
            Download Image
          </Button>
          <Button variant="secondary" onClick={() => setPreviewImage(null)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default FilledChecklistTable;
