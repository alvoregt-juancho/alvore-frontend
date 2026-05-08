import React, { useState, useEffect } from "react";
import { Button, Form, Table, Modal } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchDepartments,
  addDepartment,
  removeDepartment,
  updateDepartment,
} from "../../Redux/Slice/DepartmentSlice"; // update path accordingly
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DepartmentPage = () => {
  const dispatch = useDispatch();

  const { Department, loading, error } = useSelector((state) => state.Department);

  const [department, setDepartment] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleAddOrUpdateDepartment = (e) => {
    e.preventDefault();

    if (!department.trim()) {
      toast.warning("Department name cannot be empty");
      return;
    }

    if (editIndex !== null) {
      dispatch(updateDepartment({ id: editId, updatedData: department }))
        .unwrap()
        .then(() => {
          toast.success("Department updated successfully ✅");
          resetForm();
          dispatch(fetchDepartments());
        })
        .catch(() => toast.error("Failed to update department ❌"));
    } else {
      dispatch(addDepartment(department))
        .unwrap()
        .then(() => {
          toast.success("Department added successfully ✅");
          resetForm();
          dispatch(fetchDepartments());
        })
        .catch(() => toast.error("Failed to add department ❌"));
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setDepartment(Department[index]?.departmentName);
    setEditId(Department[index]?._id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      dispatch(removeDepartment(id))
        .unwrap()
        .then(() => {
          toast.success("Department deleted successfully ✅");
          if (editId === id) resetForm();
          dispatch(fetchDepartments());
        })
        .catch(() => toast.error("Failed to delete department ❌"));
    }
  };

  const resetForm = () => {
    setDepartment("");
    setEditIndex(null);
    setEditId(null);
    setShowModal(false);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => resetForm();

  return (
    <div className="container-fluid px-2 px-md-4 mt-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div
        className="mb-4 border-0 mybg text-white"
        style={{ borderRadius: "12px", padding: "1.2rem", minHeight: "80px" }}
      >
        <h2 className="mb-0">Manage Departments</h2>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <Button variant="primary" onClick={openModal}>
          Add Department
        </Button>
      </div>

      <Modal show={showModal} onHide={closeModal} backdrop="static" keyboard={false} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? "Edit" : "Add"} Department</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddOrUpdateDepartment}>
            <Form.Group controlId="formDepartment">
              <Form.Label>Department Name  <small className="text-danger">*</small></Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                autoComplete="off"
                required
              />
            </Form.Group>
            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {editIndex !== null ? "Update" : "Add"} Department
              </Button>
              <Button variant="secondary" onClick={closeModal} disabled={loading}>
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <hr />

      <h4 className="mt-4">Department List</h4>

      {loading && <p>Loading departments...</p>}

      {!loading && Department?.length === 0 && <p>No departments added yet.</p>}

      {!loading && Department?.length > 0 && (
        <div className="table-responsive">
          <Table striped bordered hover className="mt-3 align-middle text-center">
            <thead>
              <tr>
                <th>#</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Department?.map((dept, index) => (
                <tr key={dept._id}>
                  <td>{index + 1}</td>
                  <td>{dept.departmentName}</td>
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
                        onClick={() => handleDelete(dept._id)}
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

export default DepartmentPage;
