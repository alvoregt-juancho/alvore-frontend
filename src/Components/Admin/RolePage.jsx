// src/pages/RolePage.jsx
import React, { useEffect, useState } from "react";
import { Form, Button, Table, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchRoles,
  createRole,
  updateRole,
  deleteRole,
} from "../../Redux/Slice/Role&PermissionSlice";
import {
  showSuccessToast,
  showErrorToast,
} from "../../utilities/CustomToast.js";

const RolePage = () => {
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const dispatch = useDispatch();
  const { roles } = useSelector((state) => state.roles);

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  const handleAddOrUpdateRole = async () => {
    const trimmedName = roleName.trim();
    const trimmedDescription = roleDescription.trim();

    if (!trimmedName || !trimmedDescription) {
      showErrorToast("Both Role Name and Description are required.");
      return;
    }

    const roleData = {
      roleName: trimmedName,
      description: trimmedDescription,
    };

    if (editingId) {
      const res = await dispatch(updateRole({ id: editingId, roleData }));
      if (res?.type === "roles/update/fulfilled") {
        showSuccessToast("Role updated successfully!");
        dispatch(fetchRoles());
      } else {
        showErrorToast("Failed to update role.");
      }
    } else {
      const res = await dispatch(createRole(roleData));
      if (res?.type === "roles/create/fulfilled") {
        showSuccessToast("Role created successfully!");
        dispatch(fetchRoles());
      } else {
        showErrorToast("Failed to create role.");
      }
    }

    setRoleName("");
    setRoleDescription("");
    setEditingId(null);
    setShowModal(false);
  };

  const handleEdit = (role) => {
    setRoleName(role.roleName);
    setRoleDescription(role.description);
    setEditingId(role._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this role?")) {
      const res = await dispatch(deleteRole(id));
      if (res?.type === "roles/delete/fulfilled") {
        showSuccessToast("Role deleted successfully!");
        dispatch(fetchRoles());
      } else {
        showErrorToast("Failed to delete role.");
      }
    }
  };

  const closeModal = () => {
    setRoleName("");
    setRoleDescription("");
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="container mt-5">
      <div className="mb-4 border-0 mybg text-white" style={{ borderRadius: "12px", padding: "1.2rem", height: "80px" }}>
        <h2 className="mb-4">Role Management</h2>
      </div>

      <div className="d-flex justify-content-end">
        <Button onClick={() => setShowModal(true)} className="mb-3">
          Add New Role
        </Button>
      </div>

      {roles.length > 0 ? (
        <Table bordered hover responsive className="text-center">
          <thead>
            <tr>
              <th>Role Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role._id}>
                <td>{role.roleName}</td>
                <td>{role.description}</td>
                <td>
                  <Button variant="btn btn-sm btn-outline-primary" size="sm" className="me-2" onClick={() => handleEdit(role)}>
                    <i className="fas fa-edit me-1"></i>Edit
                  </Button>
                  <Button variant="btn btn-sm btn-outline-danger" size="sm" onClick={() => handleDelete(role._id)}>
                    <i className="fas fa-trash-alt me-1"></i>Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No roles added yet.</p>
      )}

      <Modal show={showModal} onHide={closeModal} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? "Edit Role" : "Add Role"}</Modal.Title>
        </Modal.Header>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddOrUpdateRole();
          }}
        >
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>
                Role Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="e.g. Admin, Manager"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Role Description <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                value={roleDescription}
                onChange={(e) => setRoleDescription(e.target.value)}
                placeholder="e.g. Full access to the system"
                required
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button type="submit">{editingId ? "Update Role" : "Add Role"}</Button>
            <Button variant="secondary" onClick={closeModal}>
              Cancel
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default RolePage;