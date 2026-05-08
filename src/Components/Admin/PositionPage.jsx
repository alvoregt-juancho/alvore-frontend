import React, { useState, useEffect } from "react";
import { Button, Form, Table, Modal } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchPositions,
  addPosition,
  removePosition,
  updatePosition,
} from "../../Redux/Slice/PositionSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PositionPage = () => {
  const dispatch = useDispatch();

  const { Position, loading, error } = useSelector((state) => state.Position);

  const [position, setPosition] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchPositions());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleAddOrUpdatePosition = (e) => {
    e.preventDefault();


    if (editIndex !== null) {
      dispatch(updatePosition({ id: editId, updatedData: position }))
        .unwrap()
        .then(() => {
          toast.success("Position updated successfully ✅");
          setPosition("");
          setEditIndex(null);
          setEditId(null);
          setShowModal(false);
          dispatch(fetchPositions());
        })
        .catch(() => {
          toast.error("Failed to update position ❌");
        });
    } else {
      dispatch(addPosition(position))
        .unwrap()
        .then(() => {
          toast.success("Position added successfully ✅");
          setPosition("");
          setShowModal(false);
          dispatch(fetchPositions());
        })
        .catch(() => {
          toast.error("Failed to add position ❌");
        });
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setPosition(Position[index]?.positionName);
    setEditId(Position[index]?._id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this position?")) {
      dispatch(removePosition(id))
        .unwrap()
        .then(() => {
          toast.success("Position deleted successfully ✅");
          if (editId === id) {
            setEditIndex(null);
            setEditId(null);
            setPosition("");
          }
          dispatch(fetchPositions());
        })
        .catch(() => {
          toast.error("Failed to delete position ❌");
        });
    }
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setEditIndex(null);
    setEditId(null);
    setPosition("");
  };

  return (
    <div className="container-fluid px-2 px-md-4 mt-4">
      {/* ToastContainer should be inside main return */}
      <ToastContainer position="top-right" autoClose={3000} />

      <div
        className="mb-4 border-0 mybg text-white"
        style={{ borderRadius: "12px", padding: "1.2rem", minHeight: "60px" }}
      >
        <h2 className="fw-bold fs-4 fs-md-3 mt-2">Manage Employee Positions</h2>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <Button variant="primary" onClick={openModal}>
          Add Position
        </Button>
      </div>

      <Modal
        show={showModal}
        onHide={closeModal}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? "Edit" : "Add"} Position</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddOrUpdatePosition}>
            <Form.Group controlId="formPosition">
              <Form.Label>Position Name <small className="text-danger">*</small></Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                autoComplete="off"
                required
              />
            </Form.Group>
            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {editIndex !== null ? "Update" : "Add"} Position
              </Button>
              <Button variant="secondary" onClick={closeModal} disabled={loading}>
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <hr />

      <h4 className="mt-4">Position List</h4>

      {loading && <p>Loading positions...</p>}

      {!loading && Position?.length === 0 && <p>No positions added yet.</p>}

      {!loading && Position?.length > 0 && (
        <div className="table-responsive">
          <Table striped bordered hover className="mt-3 align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Position</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Position.map((pos, index) => (
                <tr key={pos._id}>
                  <td>{index + 1}</td>
                  <td>{pos.positionName}</td>
                  <td>
                    <div className="d-flex flex-wrap gap-2 justify-content-center">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleEdit(index)}
                      >
                        <i className="fas fa-edit me-1"></i>Edit

                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(pos._id)}
                      >
                        <i className="fas fa-trash-alt me-1"></i>Delete

                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default PositionPage;
