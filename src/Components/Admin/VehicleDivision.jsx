import React, { useEffect, useState } from 'react';
import { Table, Button, Form, Modal } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchVehicleDivisions,
  addVehicleDivision,
  updateVehicleDivision,
  removeVehicleDivision,
} from '../../Redux/Slice/VehicleDivisonSlice';

import {
  GetRoleswithPermisssion
} from "../../Redux/Slice/Role&PermissionSlice.js";

import {
  showSuccessToast,
  showErrorToast,
} from '../../utilities/CustomToast';

const VehicleDivision = () => {
  const dispatch = useDispatch();
  const roleId = localStorage.getItem("roleId");

  const { divisions, loading, error } = useSelector(state => state.vehicleDivisions);
  const { getPermissions } = useSelector((state) => state.roles);

  const [newDivisionName, setNewDivisionName] = useState('');
  const [newZone, setNewZone] = useState('');
  const [Permission, setPermission] = useState(false);

  const [editDivision, setEditDivision] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    dispatch(fetchVehicleDivisions());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);

  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);

  const handleAddDivision = async (e) => {

    e.preventDefault();

    const res = await dispatch(addVehicleDivision({
      divisionName: newDivisionName.trim(),
      zone: newZone.trim()
    }));

    if (!res.error) {
      showSuccessToast("Division added successfully");
      setShowAddModal(false);
      setNewDivisionName('');
      setNewZone('');
    } else {
      showErrorToast("Failed to add division");
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete?");
    if (!confirm) return;

    const res = await dispatch(removeVehicleDivision(id));
    dispatch(fetchVehicleDivisions())
    if (!res.error) {
      showSuccessToast("Division deleted successfully");
    } else {
      showErrorToast("Failed to delete division");
    }
  };

  const handleEditClick = (division) => {
    setEditDivision(division);
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    if (!editDivision.divisionName.trim()) {
      return showErrorToast("Division name is required");
    }

    const res = await dispatch(updateVehicleDivision({
      id: editDivision._id,
      divisionName: editDivision.divisionName.trim(),
      zone: editDivision.zone?.trim() || '',
    }));

    if (!res.error) {
      showSuccessToast("Division updated successfully");
      setShowEditModal(false);
      setEditDivision(null);
    } else {
      showErrorToast("Failed to update division");
    }
  };

  const CreateVehicleDivisionPermission = Permission?.[3]?.isCreate;
  const EditVehicleDivisionPermission = Permission?.[3]?.isEdit;
  const DeleteVehicleDivisionPermission = Permission?.[3]?.isDelete;

  return (
    <div className="container mt-5">
      <div className="mb-4 border-0 mybg text-white" style={{ borderRadius: "12px", padding: "1.2rem" }}>
        <h4 className="fw-bold mt-2">Vehicle Divisions</h4>
      </div>

      {CreateVehicleDivisionPermission && (
        <div className="d-flex justify-content-end">
          <Button variant="primary" className="mb-3" onClick={() => setShowAddModal(true)}>
            Add New Division
          </Button>
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <Table striped bordered hover className="text-center">
        <thead>
          <tr>
            <th>#</th>
            <th>Division Name</th>
            <th>Zone</th>
            {(EditVehicleDivisionPermission || DeleteVehicleDivisionPermission) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {divisions?.map((division, index) => (
            <tr key={division._id}>
              <td>{index + 1}</td>
              <td>{division.divisionName}</td>
              <td>{division.zone || '-'}</td>
              {(EditVehicleDivisionPermission || DeleteVehicleDivisionPermission) && (
                <td>
                  {EditVehicleDivisionPermission && (
                    <Button
                      variant="btn btn-sm btn-outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEditClick(division)}
                    >
                      <i className="fas fa-edit me-1"></i>Edit

                    </Button>
                  )}
                  {DeleteVehicleDivisionPermission && (
                    <Button
                      variant="btn btn-sm btn-outline-danger"
                      size="sm"
                      onClick={() => handleDelete(division._id)}
                    >
                      <i className="fas fa-trash-alt me-1"></i>Delete

                    </Button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Add Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Vehicle Division</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddDivision}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>
                Division Name <small className="text-danger">*</small>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter division name"
                value={newDivisionName}
                onChange={(e) => setNewDivisionName(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>
                Zone <small className="text-danger">*</small>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter zone"
                value={newZone}
                onChange={(e) => setNewZone(e.target.value)}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add Division
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>


      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Division</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Division Name</Form.Label>
            <Form.Control
              type="text"
              value={editDivision?.divisionName || ''}
              onChange={(e) =>
                setEditDivision({ ...editDivision, divisionName: e.target.value })
              }
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Zone</Form.Label>
            <Form.Control
              type="text"
              value={editDivision?.zone || ''}
              onChange={(e) =>
                setEditDivision({ ...editDivision, zone: e.target.value })
              }
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSaveEdit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default VehicleDivision;
