import React, { useEffect, useState } from 'react';
import { Edit } from 'lucide-react';
import { fetchRoles, GetRoleswithPermisssion, updatePermissions } from '../../Redux/Slice/Role&PermissionSlice';
import { useDispatch, useSelector } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal } from 'react-bootstrap';
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
  showWarningToast,
} from "../../utilities/CustomToast.js";

const RoleManagementSystem = () => {
  const [currentView, setCurrentView] = useState('roleList');
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);

  const [permissionsState, setPermissionsState] = useState({}); // permissions grouped by module

  const dispatch = useDispatch();

  const { roles, loading, error: reduxError } = useSelector((state) => state.roles);

  // Fetch roles once
  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  const handleEditRole = (role) => {
    setSelectedRole(role);
    dispatch(GetRoleswithPermisssion(role._id)).then((res) => {
      if (res.payload?.data) {
        const grouped = {};
        res.payload.data.forEach((item) => {
          const moduleName = item.sidebarName || 'Other';
          console.log("moduleName", moduleName);
          if (!grouped[moduleName]) grouped[moduleName] = [];
          grouped[moduleName].push({
            feature: item.subSidebar,
            isGet: item.isGet,
            isCreate: item.isCreate,
            isEdit: item.isEdit,
            isDelete: item.isDelete,
            permission: item.permission,
            _id: item._id,
          });

        });

        setPermissionsState(grouped);
        setShowPermissionsModal(true);
      }
    });
  };
  const handleSavePermissions = () => {
    if (!selectedRole) return;

    const updatedPermissions = [];

    Object.entries(permissionsState).forEach(([moduleName, features]) => {
      console.log("features", features);
      features.forEach((feature) => {
        updatedPermissions.push({
          _id: feature._id, // Make sure _id is part of each feature from backend
          isGet: feature.isGet,
          isCreate: feature.isCreate,
          isEdit: feature.isEdit,
          isDelete: feature.isDelete,
          permission: feature.permission,
        });
      });
    });

    dispatch(updatePermissions({ roleId: selectedRole._id, roleData: updatedPermissions }))
      .unwrap()
      .then(() => {
        showSuccessToast('Permissions updated successfully!');
        dispatch(GetRoleswithPermisssion(selectedRole._id))
        handleClosePermissionsModal();
        dispatch(fetchRoles());
      })
      .catch((error) => {
        showErrorToast('Failed to update permissions: ' + (error.message || error));
      });
  };



  const handleClosePermissionsModal = () => {
    setShowPermissionsModal(false);
    setSelectedRole(null);
    setCurrentView('roleList');
    setPermissionsState({});
  };

  useEffect(() => {
    document.body.style.overflow = showPermissionsModal ? 'hidden' : 'auto';
  }, [showPermissionsModal]);

  const togglePermission = (module, index, permissionType) => {
    setPermissionsState((prev) => {
      const updated = { ...prev };
      updated[module] = [...updated[module]];
      updated[module][index] = { ...updated[module][index] };
      updated[module][index][permissionType] = !updated[module][index][permissionType];
      return updated;
    });
  };

  const RoleListView = () => (
    <div className="card shadow rounded-3 p-3">
      <div className="card-header bg-white border-bottom pb-0">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 gap-2">
          <h2 className="card-title h4 m-0">Permissions</h2>
        </div>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table align-middle table-hover table-borderless mb-0 text-center">
            <thead className="table-light">
              <tr>
                <th>Role</th>
                <th>Type</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {roles?.length > 0 ? (
                roles.map((role) => (
                  <tr key={role._id || role.id}>
                    <td>{role.roleName}</td>
                    <td>
                      <span className="badge bg-light text-primary">{role.description}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-success"
                        title="Edit"
                        onClick={() => handleEditRole(role)}
                      >
                        <Edit size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center text-muted py-4">
                    No roles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card-footer bg-white d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <small className="text-muted">Records: 1 to {roles?.length || 0} of {roles?.length || 0}</small>
        <nav>
          <ul className="pagination pagination-sm mb-0">
            <li className="page-item disabled">
              <span className="page-link">‹</span>
            </li>
            <li className="page-item active">
              <span className="page-link">1</span>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                ›
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );

  const PermissionsView = () => (
    <div>
      {Object.entries(permissionsState).map(([module, features]) => (
        <div key={module} className="mb-5">
          <div className="bg-light p-3 rounded mb-3">
            <h3 className="h5 mb-0">{module}</h3>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>Module</th>
                  <th>Module Permission</th>
                  <th>Feature</th>
                  <th>View</th>
                  <th>Add</th>
                  <th>Edit</th>
                  <th>Delete</th>
                  <th>Permission</th>

                </tr>
              </thead>
              <tbody>
                {features.map((item, index) => (
                  <tr key={index}>

                    <td>{index === 0 ? module : ''}</td>
                    <td>
                      {index === 0 ? (
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={features.some(f => f.permission)}
                          onChange={() =>
                            setPermissionsState((prev) => {
                              const updated = { ...prev };
                              updated[module] = updated[module].map((f) => ({
                                ...f,
                                permission: !features[0].permission,
                              }));
                              return updated;
                            })
                          }
                        />
                      ) : null}
                    </td>
                    <td>{item.feature || '-'}</td>

                    {['isGet', 'isCreate', 'isEdit', 'isDelete', 'permission'].map((type, idx) => (
                      <td key={idx}>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={item[type]}
                          onChange={() => togglePermission(module, index, type)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <div className="border-top pt-4 mt-4 d-flex justify-content-end gap-3">
        <button className="btn btn-outline-secondary" onClick={handleClosePermissionsModal}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={handleSavePermissions}>
          Save Permissions
        </button>
      </div>
    </div>
  );
  return (
    <div className="min-vh-100 bg-light p-2 p-md-3">
      <div
        className="mb-4 border-0 mybg text-white"
        style={{ borderRadius: '12px', padding: '1.2rem', height: '80px' }}
      >
        <h2 className="mb-4">Permission Management</h2>
      </div>
      <div className="">
        <div className="row justify-content-center">
          {currentView === 'roleList' ? <RoleListView /> : <PermissionsView />}
        </div>
      </div>

      <Modal
        show={showPermissionsModal}
        onHide={handleClosePermissionsModal}
        size="xl"
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Assign Permission ({selectedRole?.roleName})</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <PermissionsView />
        </Modal.Body>
      </Modal>

    </div>
  );
};

export default RoleManagementSystem;
