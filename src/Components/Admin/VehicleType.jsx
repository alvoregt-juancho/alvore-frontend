import React, { useEffect, useState } from "react";
import { Form, Button, Row, Col, Table, Spinner, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchVehicleTypes,
  addVehicleType,
  removeVehicleType,
  updateVehicleType,
} from "../../Redux/Slice/VehicleTypeSlice";
import { GetRoleswithPermisssion } from "../../Redux/Slice/Role&PermissionSlice";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
} from "../../utilities/CustomToast";

const ManageVehicle = () => {
  const [showModal, setShowModal] = useState(false);
  const roleId = localStorage.getItem("roleId");
  const [Permission, setPermission] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const dispatch = useDispatch();
  const { vehicleTypes, loading, error } = useSelector((state) => state.vehicleTypes);

  const [formData, setFormData] = useState({
    vehicleType: "",
    description: "",
    brand: "",
    model: "",
    year: "",
    color: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchVehicleTypes());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { vehicleType, description, brand, model, year, color } = formData;

    if (editId) {
      dispatch(updateVehicleType({ id: editId, data: formData }))
        .then((res) => {
          if (!res.error) {
            showSuccessToast("Vehicle type updated successfully");
            resetForm();
          } else {
            showErrorToast("Update failed");
          }
        });
    } else {
      dispatch(addVehicleType(formData))
        .then((res) => {
          console.log(res);
          if (!res.error) {
            showSuccessToast("Vehicle type added successfully");
            resetForm();
          } else if (res.payload.status === 409) {
            showInfoToast("Vehicle type already exist");

          } else {
            showErrorToast("Creation failed");
          }
        });
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (confirmed) {
      dispatch(removeVehicleType(id))
        .then((res) => {
          if (!res.error) {
            showSuccessToast("Vehicle type deleted");
          } else {
            showErrorToast("Deletion failed");
          }
        });
    }
  };

  const handleEdit = (vehicle) => {
    setFormData(vehicle);
    setEditId(vehicle._id);
    openModal();
  };

  const resetForm = () => {
    setFormData({
      vehicleType: "",
      description: "",
      brand: "",
      model: "",
      year: "",
      color: "",
    });
    setEditId(null);
    closeModal();
  };

  const { getPermissions } = useSelector((state) => state.roles);
  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);

  const CreateVehicleTypePermission = Permission?.[2]?.isCreate;
  const EditVehicleTypePermission = Permission?.[2]?.isEdit;
  const DeleteVehicleTypePermission = Permission?.[2]?.isDelete;

  return (
    <div className="p-4">
      <div className="mb-4 border-0 mybg text-white" style={{ borderRadius: "12px", padding: "1.2rem" }}>
        <h4 className="fw-bold mt-2 just">Vehicle Types</h4>
      </div>

      {CreateVehicleTypePermission && (
        <div className="d-flex justify-content-end mb-2">
          <Button onClick={openModal}>Add Vehicle Type</Button>
        </div>
      )}

<Modal
  show={showModal}
  onHide={closeModal}
  centered
  size="lg"
  animation={true}
  backdrop="static"
  className="fade-modal"
>
  <Modal.Header closeButton>
    <Modal.Title>{editId ? "Edit" : "Add"} Vehicle Type</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form onSubmit={handleSubmit}>
      <Row className="mb-3">
        {["vehicleType", "description",
          
        ].map((field, idx) => (
          <Col md={6} key={idx}>
            <Form.Group controlId={field}>
              <Form.Label>
                {field.charAt(0).toUpperCase() + field.slice(1)}
                {field !== "description" && <span className="text-danger"> *</span>}
              </Form.Label>

              {field === "year" ? (
                <Form.Control
                  type="number"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={`Enter ${field}`}
                  required={field !== "description"} // ✅ required for all except description
                />
              ) : (
                <Form.Control
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={`Enter ${field}`}
                  required={field !== "description"} // ✅ required for all except description
                />
              )}
            </Form.Group>
          </Col>
        ))}
      </Row>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : editId ? "Update" : "Save"}
      </Button>
      <Button variant="secondary" onClick={resetForm} className="ms-2">
        Cancel
      </Button>
    </Form>
  </Modal.Body>
</Modal>



      <Table striped bordered hover className="text-center mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Vehicle Type</th>
            <th>Description</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Color</th>
            <th>Year</th>
            {(EditVehicleTypePermission || DeleteVehicleTypePermission) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {vehicleTypes?.map((v, index) => (
            <tr key={v._id}>
              <td>{index + 1}</td>
              <td>{v.vehicleType}</td>
              <td>{v.description || "-"}</td>
              <td>{v.brand}</td>
              <td>{v.model}</td>
              <td>{v.color}</td>
              <td>{v.year}</td>
              {(EditVehicleTypePermission || DeleteVehicleTypePermission) && (
                <td>
                  {EditVehicleTypePermission && <Button size="sm" variant="outline-primary" onClick={() => handleEdit(v)}>                              <i className="fas fa-edit me-1"></i>Edit
                  </Button>}
                  {DeleteVehicleTypePermission && <Button size="sm" variant="outline-danger" className="ms-2" onClick={() => handleDelete(v._id)}>                              <i className="fas fa-trash-alt me-1"></i>Delete
                  </Button>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ManageVehicle;
