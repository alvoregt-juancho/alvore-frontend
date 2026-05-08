// src/pages/ManageVehicle.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Modal, Form, Button, Row, Col, Table, Spinner } from "react-bootstrap";

import {
  fetchVehicles,
  addVehicle,
  deleteVehicle,
  updateVehicle,
} from "../../Redux/Slice/VehicleSlice";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
} from "../../utilities/CustomToast";
import { GetRoleswithPermisssion } from "../../Redux/Slice/Role&PermissionSlice.js";
import { fetchVehicleTypes } from "../../Redux/Slice/VehicleTypeSlice";
import { fetchVehicleDivisions } from "../../Redux/Slice/VehicleDivisonSlice";
import { fetchInsurances } from "../../Redux/Slice/InsuranceSlice";
import { fetchBranches, getroutenamebybranchid } from "../../Redux/Slice/branchSlice";
import Loader from "../../LayOut/Loader";

const initialFormData = {
  economicNumber: "",
  vehicleType: "",
  Brand: "",
  Model: "",
  Year: "",
  plateNumber: "",
  VIN: "",
  vehicleDivision: "",
  insuranceCompany: "",
  uploadInsurance: null,
  vehicleCard: null,
  branchCode: "",
  route: "", // ✅ Added route field
  startDate: "",
  endDate: "",
  policyNumber: "",
};

const ManageVehicle = () => {
  const dispatch = useDispatch();
  const { vehicles, loading } = useSelector((state) => state.vehicles);
  const { vehicleTypes } = useSelector((state) => state.vehicleTypes);
  const { divisions } = useSelector(state => state.vehicleDivisions);
  const { insurances } = useSelector((state) => state.insurances);
  const { branches } = useSelector((state) => state.branches);
  const { getPermissions } = useSelector((state) => state.roles);

  const roleId = localStorage.getItem("roleId");
  const [showModal, setShowModal] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [Permission, setPermission] = useState([]);
  const [routes, setRoutes] = useState([]); // ✅ Route state

  useEffect(() => {
    dispatch(fetchVehicles());
    dispatch(fetchVehicleTypes());
    dispatch(fetchVehicleDivisions());
    dispatch(fetchInsurances());
    dispatch(fetchBranches());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch, roleId]);

  useEffect(() => {
    if (getPermissions?.data) setPermission(getPermissions.data);
  }, [getPermissions]);

  const handleBranchChange = async (e) => {
    const branchId = e.target.value; // ✅ yeh ab string ID hoga, object nahi

    setFormData((prev) => ({
      ...prev,
      branchCode: branchId,
      route: ""
    }));
    console.log("branchId", branchId);
    if (branchId) {
      const res = await dispatch(getroutenamebybranchid(branchId)); // ✅ ab sahi ID jaayegi
      if (res?.payload) {
        setRoutes(res.payload);
      }
    } else {
      setRoutes([]);
    }
  };


  const openPdfModal = useCallback((url) => {
    setPdfUrl(url);
    setShowPdfModal(true);
  }, []);

  const closePdfModal = () => {
    setPdfUrl(null);
    setShowPdfModal(false);
  };

  const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toISOString().split("T")[0]; // returns 'yyyy-MM-dd'
};

  const openModalForEdit = (vehicle) => {
    console.log("vehicle",vehicle);
   setFormData({
  ...initialFormData,
  ...vehicle,
  uploadInsurance: null,
  vehicleCard: null,
  brand: vehicle.brand || "",
  model: vehicle.model || "",
  year: vehicle.year || "", 
  plateNumber: vehicle.plateNumber || "",
  vin: vehicle.vin || "",
  policyNumber: vehicle.policyNumber || "",
  branchCode: vehicle.branchCode?._id || "",
  vehicleDivision: vehicle.vehicleDivision?._id || "",
  insuranceCompany: vehicle.insuranceCompany?._id || "",
  vehicleType: vehicle.vehicleType?._id || "",
  route: vehicle.route?._id || "",
  startDate: formatDate(vehicle.startDate),
  endDate: formatDate(vehicle.endDate),
});

    setEditMode(true);
    setEditId(vehicle._id);
    setShowModal(true);
  };

  const openModalForCreate = () => {
    setFormData(initialFormData);
    setEditMode(false);
    setEditId(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData(initialFormData);
    setEditMode(false);
    setEditId(null);
    setRoutes([]);
  };

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] || null : value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const formPayload = new FormData();

  Object.entries(formData).forEach(([key, value]) => {
    if (value !== null && value !== "") {
      formPayload.append(key, value);
    }
  });

  try {
    const action = editMode
      ? updateVehicle({ id: editId, data: formPayload })
      : addVehicle(formPayload);

    const res = await dispatch(action);
    const successType = editMode ? "vehicles/update/fulfilled" : "vehicles/add/fulfilled";

    if (res?.type === successType) {
      dispatch(fetchVehicles());
      showSuccessToast(`Vehicle ${editMode ? "updated" : "created"} successfully!`);
      closeModal();
    } 
    // ✅ Duplicate checks
    else if (res?.payload?.message === "Vehicle with this number already exists") {
      showErrorToast("Economic Number already exists!");
    } 
    else if (res?.payload?.message === "Policy Number with this number already exists") {
      showErrorToast("Policy Number already exists!");
    } 
    // Agar 409 aaya but message nahi mila
    else if (res?.error?.message?.includes("409")) {
      showErrorToast("Duplicate entry found!");
    } 
    else {
      showErrorToast(`Failed to ${editMode ? "update" : "create"} vehicle.`);
    }
  } catch (error) {
    if (error?.response?.status === 409) {
      const msg = error?.response?.data?.message || "Duplicate entry found!";
      showErrorToast(msg);
    } else {
      showErrorToast("Error in submission: " + error.message);
    }
  }
};


  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      dispatch(deleteVehicle(id))
        .then((res) => {
          if (res.type === "vehicles/delete/fulfilled") {
            dispatch(fetchVehicles());
            showSuccessToast("Vehicle deleted successfully!");
          } else {
            showErrorToast("Failed to delete vehicle.");
          }
        })
        .catch((error) => {
          showErrorToast("Error deleting vehicle: " + error.message);
        });
    } else {
      showInfoToast("Deletion cancelled.");
    }
  };

  const CreateVehiclePermission = Permission[5]?.isCreate;
  const EditVehiclePermission = Permission[5]?.isEdit;
  const DeleteVehiclePermission = Permission[5]?.isDelete;

  return (
    <div className="container mt-4">
      <div className="mb-4 border-0 mybg text-white" style={{ borderRadius: "12px", padding: "1.2rem", height: "80px" }}>
        <h4 className="mb-0">Vehicles Management</h4>
      </div>

      {CreateVehiclePermission === true && (
        <div className="d-flex justify-content-end mb-3">
          <Button variant="primary" onClick={openModalForCreate}>Create Vehicle</Button>
        </div>
      )}

     <Modal show={showModal} onHide={closeModal} centered size="lg" backdrop="static" keyboard={false}>
  <Modal.Header closeButton>
    <Modal.Title>{editMode ? "Edit Vehicle" : "Vehicle Management"}</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form onSubmit={handleSubmit} encType="multipart/form-data">
      {/* Economic Number & Vehicle Type */}
      <Row>
        <Col md={6}>
          <Form.Group controlId="economicNumber">
            <Form.Label>
              Economic Number <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              name="economicNumber"
              type="text"
              onChange={handleChange}
              required
              value={formData.economicNumber}
              placeholder="Enter Economic Number"
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="vehicleType">
            <Form.Label>
              Vehicle Type <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              name="vehicleType"
              onChange={handleChange}
              value={formData.vehicleType}
              required
            >
              <option value="">Select Vehicle Type</option>
              {vehicleTypes.map((type) => (
                <option key={type._id} value={type._id}>
                  {type.vehicleType}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* NEW FIELDS - as per client */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group controlId="brand">
            <Form.Label>Brand (Marca) <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              name="Brand"
              value={formData.Brand}
              onChange={handleChange}
              placeholder="Enter Brand"
              required
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="model">
            <Form.Label>Model <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              name="Model"
              value={formData.Model}
              onChange={handleChange}
              placeholder="Enter Model"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={4}>
          <Form.Group controlId="year">
            <Form.Label>Year <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="number"
              name="Year"
              value={formData.Year}
              onChange={handleChange}
              placeholder="Enter Year"
              required
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group controlId="plateNumber">
            <Form.Label>Plate Number <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              name="plateNumber"
              value={formData.plateNumber}
              onChange={handleChange}
              placeholder="Enter Plate Number"
              required
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group controlId="vin">
            <Form.Label>VIN <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              name="VIN"
              value={formData.VIN}
              onChange={handleChange}
              placeholder="Enter VIN"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Vehicle Division & Insurance */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group controlId="vehicleDivision">
            <Form.Label>
              Vehicle Division <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              name="vehicleDivision"
              onChange={handleChange}
              value={formData.vehicleDivision}
              required
            >
              <option value="">Select Vehicle Division</option>
              {divisions.map((div) => (
                <option key={div._id} value={div._id}>
                  {div.divisionName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="insuranceCompany">
            <Form.Label>
              Insurance Company <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              name="insuranceCompany"
              onChange={handleChange}
              value={formData.insuranceCompany}
              required
            >
              <option value="">Select Insurance Company</option>
              {insurances.map((ins) => (
                <option key={ins._id} value={ins._id}>
                  {ins.companyName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Branch & Route */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group controlId="branchCode">
            <Form.Label>
              Branch Code <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              name="branchCode"
              onChange={handleBranchChange}
              value={formData.branchCode}
              required
            >
              <option value="">Select Branch</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.branchCode}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="route">
            <Form.Label>
              Route <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              name="route"
              onChange={handleChange}
              value={formData.route}
              required
              disabled={!routes.length}
            >
              <option value="">Select Route</option>
              {routes.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.routeNumber}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Upload Files */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group controlId="uploadInsurance">
            <Form.Label>Upload Insurance</Form.Label>
            <Form.Control
              name="uploadInsurance"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="vehicleCard">
            <Form.Label>Upload Vehicle Card</Form.Label>
            <Form.Control
              name="vehicleCard"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Insurance Dates */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Insurance Start Date</Form.Label>
            <Form.Control
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Insurance End Date</Form.Label>
            <Form.Control
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Policy Number */}
      <Row className="mt-2">
        <Col md={6}>
          <Form.Group controlId="policyNumber">
            <Form.Label>
              Policy Number <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              name="policyNumber"
              type="text"
              onChange={handleChange}
              required
              value={formData.policyNumber}
              placeholder="Enter Policy Number"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="mt-4 d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={closeModal} disabled={loading}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? (
            <Spinner animation="border" size="sm" />
          ) : editMode ? (
            "Update"
          ) : (
            "Create"
          )}
        </Button>
      </div>
    </Form>
  </Modal.Body>
</Modal>


      {/* Table */}
      <Table striped bordered hover responsive className="vehicle-table mb-0 text-center">
        <thead>
          <tr>
            <th>Economic Number</th>
            <th>Vehicle Type</th>
            <th>Vehicle Division</th>
            <th>Branch Code</th>
            <th>Route</th>
            <th>Insurance Company</th>
            <th>Insurance</th>
            {(EditVehiclePermission || DeleteVehiclePermission) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {vehicles.length === 0 ? (
            <tr>
              <td colSpan="12" className="text-center">No vehicles found.</td>
            </tr>
          ) : (
            vehicles.map((v) => (
              <tr key={v._id}>
                <td>{v.economicNumber}</td>
                <td>{v.vehicleType?.vehicleType}</td>
                <td>{v.vehicleDivision?.divisionName}</td>
                <td>{v.branchCode?.branchCode || "-"}</td>
                <td>{v.route?.routeNumber || "-"}</td>
                <td>{v.insuranceCompany?.companyName}</td>
                <td className="d-flex justify-content-center align-items-center">
                  {v.uploadInsurance ? (
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => openPdfModal(v.uploadInsurance)}
                      style={{ minWidth: "70px" }}
                    >
                      View
                    </Button>
                  ) : "N/A"}
                  {v.vehicleCard ? (
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => openPdfModal(v.vehicleCard)}
                      className="ms-2"
                      style={{ minWidth: "70px" }}
                    >
                      View
                    </Button>
                  ) : "N/A"}
                </td>
                {(EditVehiclePermission || DeleteVehiclePermission) && (
                  <td>
                    {EditVehiclePermission && (
                      <Button variant="outline-primary" size="sm" className="me-2" onClick={() => openModalForEdit(v)}>
                        <FaEdit className="me-1" /> Edit
                      </Button>
                    )}
                    {DeleteVehiclePermission && (
                      <Button variant="outline-danger" size="sm" onClick={() => handleDelete(v._id)}>
                        <FaTrash className="me-1" /> Delete
                      </Button>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* PDF Modal */}
      <Modal size="lg" show={showPdfModal} onHide={closePdfModal} centered scrollable>
        <Modal.Header closeButton>
          <Modal.Title>PDF Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ height: "80vh" }}>
          {pdfUrl ? (
            <iframe
              src={`https://docs.google.com/gview?url=${encodeURIComponent(pdfUrl)}&embedded=true`}
              style={{ width: "100%", height: "100%" }}
              frameBorder="0"
              title="PDF Preview"
            />
          ) : <div className="text-center">No PDF available</div>}

          <div className="mt-3 text-center">
            <a href={pdfUrl} className="btn btn-success" download target="_blank" rel="noopener noreferrer">
              Download PDF
            </a>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ManageVehicle;
