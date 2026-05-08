// UserManagement.js – Final Updated Code with Native Validation & Red Asterisk Fields

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser, createUser, updateUser } from "../../Redux/Slice/UserSlice";
import { fetchRoles, GetRoleswithPermisssion } from "../../Redux/Slice/Role&PermissionSlice";
import { Modal, Button } from "react-bootstrap";
import {
  showSuccessToast,
  showErrorToast,
} from "../../utilities/CustomToast";

const UserManagement = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users?.data || []);
  const rolesList = useSelector((state) => state.roles.roles || []);
  const roleId = localStorage.getItem("roleId");
  const [Permission, setPermission] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [validated, setValidated] = useState(false);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    phone: "",
    role: "",
  });

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchRoles());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);

  const { getPermissions } = useSelector((state) => state.roles);
  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);

  const CreateUserPermission = Permission?.[17]?.isCreate;
  const EditUserPermission = Permission?.[17]?.isEdit;
  const DeleteUserPermission = Permission?.[17]?.isDelete;

  const filteredUsers = users.filter((user) =>
    [user.firstname, user.lastname, user.username, user.phone, user?.role?.roleName]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await dispatch(deleteUser(id));
        dispatch(fetchUsers());
        showSuccessToast("User deleted successfully!");
      } catch {
        showErrorToast("Failed to delete user");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      firstname: "",
      lastname: "",
      username: "",
      phone: "",
      password: "",
      role: "",
    });
    setValidated(false);
    setEditUserId(null);
  };

  const handleEditUser = (user) => {
    setFormData({
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      phone: user.phone.replace(/^\+\d+/, ""),
      password: "",
      role: user.role?._id || "",
    });
    setIsEditMode(true);
    setEditUserId(user._id);
    setShowModal(true);
  };

  const handleCreateUser = () => {
    resetForm();
    setIsEditMode(false);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    resetForm();
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    const form = e.currentTarget;

    // Allow browser validation to kick in
    if (!form.checkValidity()) {
      e.preventDefault(); // STOP submission
      e.stopPropagation();
      setValidated(true);
      return;
    }

    e.preventDefault(); // ✅ Only now we prevent (after valid)
    setValidated(true);

    try {
      if (isEditMode) {
        await dispatch(updateUser({ id: editUserId, formData }));
        showSuccessToast("User updated successfully!");
      } else {
        await dispatch(createUser(formData));
        showSuccessToast("User created successfully!");
      }
      dispatch(fetchUsers());
      handleCloseModal();
    } catch {
      showErrorToast("Error processing request");
    }
  };


  return (
    <div className="container-fluid p-3 bg-light">
      <div className="mybg text-white rounded d-flex justify-content-between align-items-center p-4 mb-4">
        <h4>User Management</h4>
      </div>

      {CreateUserPermission && (
        <div className="mb-3 text-end">
          <button className="mybg text-white rounded p-2" onClick={handleCreateUser}>
            Create New User
          </button>
        </div>
      )}

      <div className="card mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="mb-0">All Users</h5>
            <input
              type="text"
              className="form-control w-auto"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table className="table table-bordered table-hover text-center">
            <thead className="table-light">
              <tr>
                <th>Username</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Phone</th>
                <th>Role</th>
                {(EditUserPermission || DeleteUserPermission) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length ? filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.username}</td>
                  <td>{user.firstname}</td>
                  <td>{user.lastname}</td>
                  <td>{user.phone}</td>
                  <td>{user?.role?.roleName}</td>
                  {(EditUserPermission || DeleteUserPermission) && (
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        {EditUserPermission && (
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEditUser(user)}
                          >
                            Edit
                          </button>
                        )}
                        {DeleteUserPermission && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(user._id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              )) : (
                <tr>
                  <td colSpan="6">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{isEditMode ? "Edit User" : "Create New User"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <Modal.Body>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Username <small className="text-danger">*</small></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">First Name <small className="text-danger">*</small></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter First Name"
                    value={formData.firstname}
                    onChange={(e) => setFormData({ ...formData, firstname: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Last Name <small className="text-danger">*</small></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Last Name"
                    value={formData.lastname}
                    onChange={(e) => setFormData({ ...formData, lastname: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Phone <small className="text-danger">*</small></label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Password <small className="text-danger">*</small></label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!isEditMode}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Role <small className="text-danger">*</small></label>
                  <select
                    className="form-select"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                  >
                    <option value="">Select Role</option>
                    {rolesList.map((r) => (
                      <option key={r._id} value={r._id}>{r.roleName}</option>
                    ))}
                  </select>
                </div>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {isEditMode ? "Update User" : "Create User"}
              </Button>
            </Modal.Footer>
          </form>

        </Modal.Body>
      </Modal>
    </div>
  );
};

export default UserManagement;