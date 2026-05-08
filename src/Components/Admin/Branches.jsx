
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
  showWarningToast,
} from "../../utilities/CustomToast.js";

import {
  fetchBranches,
  createBranch,
  deleteBranch,
  editBranch,
} from "../../Redux/Slice/branchSlice.js";

import {
  GetRoleswithPermisssion,
} from "../../Redux/Slice/Role&PermissionSlice.js";

import { Modal, Button } from "react-bootstrap";

const Branches = () => {
  const dispatch = useDispatch();
  const { branches, loading, error } = useSelector((state) => state.branches);

  const roleId = localStorage.getItem("roleId");

  const [showModal, setShowModal] = useState(false);
  const [Permission, setPermission] = useState(false);

  const [isEditMode, setIsEditMode] = useState(false);
  const [editBranchId, setEditBranchId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    branchCode: "",
    branchName: "",
    branchAddress: "",
    country: "",
    state: "",
    branchDetails: "",
  });

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    resetForm();
    setShowModal(false);
  };

  const resetForm = () => {
    setFormData({
      branchCode: "",
      branchName: "",
      branchAddress: "",
      country: "",
      state: "",
      branchDetails: "",
    });
    setIsEditMode(false);
    setEditBranchId(null);
  };

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);

  const { getPermissions } = useSelector((state) => state.roles);
  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);

  const CreateBrachPermission = Permission && Permission.length > 0 && Permission[1]?.isCreate;
  const EditBrachPermission = Permission && Permission.length > 0 && Permission[1]?.isEdit;
  const DeleteBrachPermission = Permission && Permission.length > 0 && Permission[1]?.isDelete;

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [showModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.branchCode.trim() ||
      !formData.branchName.trim() ||
      !formData.branchAddress.trim() ||
      !formData.country.trim()
    ) {
      showWarningToast("Please fill all required fields ❗");
      return;
    }

    if (isEditMode) {
      dispatch(editBranch({ id: editBranchId, updatedData: formData })).then((res) => {
        if (!res.error) {
          showSuccessToast("Branch updated successfully ✅");
          resetForm();
          dispatch(fetchBranches());
          closeModal();
        } else {
          showErrorToast("Failed to update branch ❌");
        }
      });
    } else {
      dispatch(createBranch(formData)).then((res) => {
        if (!res.error) {
          showSuccessToast("Branch created successfully ✅");
          resetForm();
          dispatch(fetchBranches());
          closeModal();
        } else {
          showErrorToast("Failed to create branch ❌");
        }
      });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this branch?")) {
      dispatch(deleteBranch(id)).then((res) => {
        if (!res.error) {
          showSuccessToast("Branch deleted successfully ✅");
        } else {
          showErrorToast("Failed to delete branch ❌");
        }
      });
    }
  };

  const handleEdit = (branch) => {
    setFormData({
      branchCode: branch.branchCode,
      branchName: branch.branchName,
      branchAddress: branch.branchAddress,
      country: branch.country,
      state: branch.state,
      branchDetails: branch.branchDetails,
    });
    setIsEditMode(true);
    setEditBranchId(branch._id);
    openModal();
  };

  const filteredBranches = branches.filter((branch) =>
    branch.branchCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.branchAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.branchDetails.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (error) {
      showErrorToast(error);
    }
  }, [error]);

  return (
    <div className="container-fluid p-4">
      <div className="mybg text-white rounded d-flex justify-content-between align-items-center p-4 mb-4">
        <div>
          <h5 className="fw-bold mb-2">🌟 ADMINISTRATION PANEL</h5>
          <p className="mb-0">
            Designed For Administrators Or Management Users Who Require <br />
            Comprehensive Access To Monitor, Manage And Control Various Aspects Of The System.
          </p>
        </div>
      </div>

      {CreateBrachPermission && (
        <div className="mb-4 text-end">
          <button className="btn btn-primary" onClick={openModal}>
            Add New Branch
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          {error}
        </div>
      )}

      <div className="mt-3 px-3 py-4 bg-white rounded shadow-sm">
        <div className="row align-items-center mb-3">
          <div className="col">
            <h5 className="fw-bold mb-0">Branch List</h5>
          </div>
          <div className="col-auto">
            <div className="input-group input-group-sm">
              <input
                type="text"
                className="form-control"
                placeholder="Search branches"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="input-group-text">
                <i className="fas fa-search text-muted"></i>
              </span>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover align-middle text-center">
            <thead className="text-white">
              <tr>
                <th>Branch Code</th>
                <th>Branch Name</th>
                <th>Address</th>
                <th>State</th>
                <th>Country</th>
                <th>Details</th>
                {(EditBrachPermission || DeleteBrachPermission) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredBranches.length === 0 ? (
                <tr>
                  <td colSpan="7">No branches found.</td>
                </tr>
              ) : (
                filteredBranches.map((branch) => (
                  <tr key={branch._id}>
                    <td>{branch.branchCode}</td>
                    <td>{branch.branchName}</td>
                    <td>{branch.branchAddress}</td>
                    <td>{branch.state || "-"}</td>
                    <td>{branch.country}</td>
                    <td>{branch.branchDetails || "-"}</td>
                    {(EditBrachPermission || DeleteBrachPermission) && (
                      <td>
                        <div className="d-flex justify-content-center gap-2">
                          {EditBrachPermission && (
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(branch)}
                            >
                              <i className="fas fa-edit me-1"></i>Edit
                            </button>
                          )}
                          {DeleteBrachPermission && (
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(branch._id)}
                            >
                              <i className="fas fa-trash-alt me-1"></i>Delete
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-end gap-2 mt-3">
          <button className="btn btn-outline-secondary btn-sm" disabled>
            &laquo;
          </button>
          <span className="btn btn-outline-primary btn-sm disabled">Page</span>
          <button className="btn btn-outline-secondary btn-sm" disabled>
            &raquo;
          </button>
        </div>
      </div>

      {/* Modal */}
      <Modal
        show={showModal}
        onHide={closeModal}
        size="lg"
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {isEditMode ? "Edit Branch" : "Create Branch"}
          </Modal.Title>
        </Modal.Header>
        <form onSubmit={handleSubmit}>
          <Modal.Body>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Branch Code  <small className="text-danger">*</small></label>
                <input
                  type="text"
                  name="branchCode"
                  value={formData.branchCode}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter branch code"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Branch Name <small className="text-danger">*</small>
                </label>
                <input
                  type="text"
                  name="branchName"
                  value={formData.branchName}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter branch name"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Address <small className="text-danger">*</small></label>
                <input
                  type="text"
                  name="branchAddress"
                  value={formData.branchAddress}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter branch address"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter state"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Country <small className="text-danger">*</small></label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter country"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Details</label>
                <textarea
                  name="branchDetails"
                  value={formData.branchDetails}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter additional branch details"
                  rows="2"
                />
              </div>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={closeModal} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Saving..." : isEditMode ? "Update" : "Create"}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </div>
  );
};

export default Branches;