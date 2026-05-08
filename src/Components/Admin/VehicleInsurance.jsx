import React, { useEffect, useState } from 'react';
import { Table, Button, Form, Modal } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';

import {
  fetchInsurances,
  addInsurance,
  updateInsurance,
  removeInsurance,
} from '../../Redux/Slice/InsuranceSlice';
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
  showWarningToast,
} from '../../utilities/CustomToast';
import { GetRoleswithPermisssion } from '../../Redux/Slice/Role&PermissionSlice';

const VehicleInsurance = () => {
  const dispatch = useDispatch();
  const { insurances, loading } = useSelector((state) => state.insurances);
  const { getPermissions } = useSelector((state) => state.roles);
  const roleId = localStorage.getItem('roleId');

  const [Permission, setPermission] = useState([]);
  const [show, setShow] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedInsurance, setSelectedInsurance] = useState({ companyName: '' });

  useEffect(() => {
    dispatch(fetchInsurances());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch, roleId]);

  useEffect(() => {
    if (getPermissions?.data) setPermission(getPermissions.data);
  }, [getPermissions]);

  const handleShow = (insurance = null) => {
    setIsEditMode(!!insurance);
    setSelectedInsurance(insurance || { companyName: '' });
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedInsurance({ companyName: '' });
  };

const handleSave = (e) => {
  e.preventDefault(); // 👈 important to stop page reload

  if (!selectedInsurance.companyName.trim()) {
    return showWarningToast("Company name is required");
  }

  const action = isEditMode
    ? updateInsurance({ id: selectedInsurance._id, data: selectedInsurance })
    : addInsurance(selectedInsurance);

  dispatch(action)
    .then(() => {
      showSuccessToast(
        isEditMode ? 'Insurance updated successfully!' : 'Insurance added successfully!'
      );
      handleClose();
    })
    .catch(() => {
      showErrorToast('Failed to save insurance. Please try again.');
    });
};


  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this insurance?')) {
      dispatch(removeInsurance(id))
        .then(() => showSuccessToast('Insurance deleted successfully!'))
        .catch(() => showErrorToast('Failed to delete insurance. Please try again.'));
    } else {
      showInfoToast('Deletion cancelled.');
    }
  };

  const CreatePermission = Permission[4]?.isCreate;
  const EditPermission = Permission[4]?.isEdit;
  const DeletePermission = Permission[4]?.isDelete;

  return (
    <div className="container-fluid px-2 px-md-4 mt-4">
      <div className="mb-4 border-0 mybg text-white" style={{ borderRadius: '12px', padding: '1.2rem' }}>
        <h3 className="mb-0">Vehicle Insurance Company</h3>
      </div>

      {CreatePermission && (
        <div className="mb-3 d-flex justify-content-end">
          <Button style={{ backgroundColor: '#0f766e' }} onClick={() => handleShow()}>
            Add Insurance Company
          </Button>
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <Table striped bordered hover responsive className="align-middle text-center">
            <thead>
              <tr>
                <th>Company Name</th>
                {(EditPermission || DeletePermission) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {insurances?.map((item) => (
                <tr key={item._id}>
                  <td>{item.companyName}</td>
                  {(EditPermission || DeletePermission) && (
                    <td>
                      {EditPermission && (
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleShow(item)}
                          className="me-2"
                        >
                          <i className="fas fa-edit me-1"></i>Edit
                        </Button>
                      )}
                      {DeletePermission && (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(item._id)}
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
        </div>
      )}

      {/* Add/Edit Insurance Modal */}
  <Modal show={show} onHide={handleClose} centered animation={true}>
  <Form onSubmit={(e) => handleSave(e)}>
    <Modal.Header closeButton>
      <Modal.Title>
        {isEditMode ? 'Edit Insurance Company' : 'Add Insurance Company'}
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group className="mb-3">
        <Form.Label>
          Company Name <small className="text-danger">*</small>
        </Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter company name"
          value={selectedInsurance.companyName}
          onChange={(e) =>
            setSelectedInsurance({ ...selectedInsurance, companyName: e.target.value })
          }
          required
        />
      </Form.Group>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={handleClose}>
        Cancel
      </Button>
      <Button type="submit" variant="primary">
        {isEditMode ? 'Save Changes' : 'Add Insurance'}
      </Button>
    </Modal.Footer>
  </Form>
</Modal>

    </div>
  );
};

export default VehicleInsurance;