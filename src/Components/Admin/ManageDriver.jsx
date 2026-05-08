import React, { useState, useEffect } from "react";
import { Button, Form, Table, Modal } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchPositions
} from "../../Redux/Slice/PositionSlice";
import {
  fetchDepartments
} from "../../Redux/Slice/DepartmentSlice";
import {
  fetchVehicles
} from "../../Redux/Slice/VehicleSlice";
import { getroutenamebybranchid, fetchBranches } from "../../Redux/Slice/branchSlice";
import { fetchRoute } from "../../Redux/Slice/RouteSlice";
import {
  fetchDrivers,
  updateDriver,
  deleteDriver,
  createDriver
} from "../../Redux/Slice/DriverSlice";
import {
  showSuccessToast,
  showErrorToast
} from "../../utilities/CustomToast.js";

const ManageDriver = () => {
  const initialDriverData = {
    firstname: "",
    lastname: "",
    middleName:"",
    dateOfBirth: "",
    Address: "",
    licenseIssueDate: "",
    uploadLicenseCopy: null,
    licenseExpDate:"" ,
    username: "",
    password: "",
    phone: "",
    licenseNumber: "",
    licenseExpDate: "",
    // position: "",
    department: "",
    profileimage: null,
    branchCode: "",
    // assignVehicles: "",
    status: "",
    route: ""
  };

  const [showPassword, setShowPassword] = useState(false);
  const [driverData, setDriverData] = useState(initialDriverData);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [routes, setRoutes] = useState([]); // ✅ Route state

  const dispatch = useDispatch();
  const { Department } = useSelector((state) => state.Department);
  const { Position } = useSelector((state) => state.Position);
  const { vehicles } = useSelector((state) => state.vehicles);
  const { branches } = useSelector((state) => state.branches); // ✅ Branch slice hona chahiye
  const driver = useSelector((state) => state.drivers.drivers || []);
console.log(driver , "🚗 Driver Data");
  useEffect(() => {
    dispatch(fetchPositions());
    dispatch(fetchDepartments());
    dispatch(fetchVehicles());
    dispatch(fetchDrivers());
    dispatch(fetchRoute());
    dispatch(fetchBranches()); // ✅ Agar branches slice bana hai
  }, [dispatch]);

  const handleView = (index) => {
    setSelectedDriver(driver[index]);
    setShowViewModal(true);
  };

  const closeViewModal = () => {
    setSelectedDriver(null);
    setShowViewModal(false);
  };

  const handleBranchChange = async (e) => {
    const branchId = e.target.value;

    setDriverData((prev) => ({
      ...prev,
      branchCode: branchId,
      route: ""
    }));

    if (branchId) {
      const res = await dispatch(getroutenamebybranchid(branchId));
      if (res?.payload) {
        setRoutes(res.payload);
      }
    } else {
      setRoutes([]);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileimage") {
      setDriverData({ ...driverData, profileimage: files[0] });
    } else {
      setDriverData({ ...driverData, [name]: value });
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();

    Object.entries(driverData).forEach(([key, value]) => {
      if (key === "profileimage" && value) {
        formData.append(key, value);
      } else if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (editId) {
      await dispatch(updateDriver({ id: editId, formData })).unwrap();
      showSuccessToast("Driver updated successfully");
      setEditId(null);
    } else {
      await dispatch(createDriver(formData)).unwrap();
      showSuccessToast("Driver added successfully");
    }

    dispatch(fetchDrivers());
    setDriverData(initialDriverData);
    closeModal();
  } catch (err) {
    console.error("❌ Error while saving driver:", err);

    // ✅ Check if error ka response 409 hai
    if (err?.message === "Username already exists" || err?.response?.status === 409) {
      showErrorToast("Username already exists! Please choose another one.");
    } else {
      showErrorToast("Error while saving driver");
    }
  }
};


  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this driver?")) return;
    try {
      const driverToDelete = driver[index];
      await dispatch(deleteDriver(driverToDelete._id)).unwrap();
      showSuccessToast("Driver deleted successfully");
      dispatch(fetchDrivers());
      if (editId === driverToDelete._id) {
        setEditId(null);
        setDriverData(initialDriverData);
      }
    } catch (err) {
      console.error(err);
      showErrorToast("Failed to delete driver");
    }
  };

// Inside handleEdit
const handleEdit = (index) => {
  const driverToEdit = driver[index];
  setEditId(driverToEdit._id);
  setDriverData({
    firstname: driverToEdit.firstname || "",
    middlename: driverToEdit.middlename || "",
    dob: driverToEdit.dob ? driverToEdit.dob.slice(0, 10) : "",
    address: driverToEdit.address || "",    
      licenseIssueDate: driverToEdit.licenseIssueDate
      ? driverToEdit.licenseIssueDate.slice(0, 10)
      : "",
    licenseCopy: null,  

    lastname: driverToEdit.lastname || "",
    username: driverToEdit.username || "",
    password: "",
    phone: driverToEdit.phone || "",
    licenseNumber: driverToEdit.licenseNumber || "",
    licenseExpDate: driverToEdit.licenseExpDate
      ? driverToEdit.licenseExpDate.slice(0, 10)
      : "",
    position: driverToEdit.position || "",
    department: driverToEdit.department || "",
    branchCode: driverToEdit.branchCode?._id || "",
    route: driverToEdit.route?._id || "",
    profileimage: null,
    status: driverToEdit.status || "",
  });

  openModal();
};

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setDriverData(initialDriverData);
  };

  return (
    <div className="container">
      <div
        className="mb-4 border-0 mybg text-white"
        style={{ borderRadius: "12px", padding: "1.2rem", height: "80px" }}
      >
        <h2>Manage Drivers</h2>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <Button variant="primary" onClick={openModal}>
          Add Driver
        </Button>
      </div>

      {/* Add/Edit Modal */}
     <Modal show={showModal} onHide={closeModal} backdrop="static" size="lg">
  <Modal.Header closeButton>
    <Modal.Title>{editId ? "Edit Driver (User)" : "Add Driver (User)"}</Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <Form onSubmit={handleSubmit}>
      <div className="row">
        {/* First Name */}
        <Form.Group className="mb-3 col-md-4">
          <Form.Label>First Name *</Form.Label>
          <Form.Control
            type="text"
            name="firstname"
            value={driverData.firstname}
            onChange={handleChange}
            placeholder="Enter first name"
            required
          />
        </Form.Group>

        {/* Middle Name */}
        <Form.Group className="mb-3 col-md-4">
          <Form.Label>Middle Name</Form.Label>
          <Form.Control
            type="text"
            name="middleName"
            value={driverData.middleName}
            onChange={handleChange}
            placeholder="Enter middle name (optional)"
          />
        </Form.Group>

        {/* Last Name */}
        <Form.Group className="mb-3 col-md-4">
          <Form.Label>Last Name *</Form.Label>
          <Form.Control
            type="text"
            name="lastname"
            value={driverData.lastname}
            onChange={handleChange}
            placeholder="Enter last name"
            required
          />
        </Form.Group>

        {/* Date of Birth */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Date of Birth *</Form.Label>
          <Form.Control
            type="date"
            name="dateOfBirth"
            value={driverData.dateOfBirth}
            onChange={handleChange}
            required
          />
        </Form.Group>

        {/* Contact Number */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Contact Number *</Form.Label>
          <Form.Control
            type="text"
            name="phone"
            value={driverData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </Form.Group>

        {/* Address */}
        <Form.Group className="mb-3 col-md-12">
          <Form.Label>Address *</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="Address"
            value={driverData.Address}
            onChange={handleChange}
            placeholder="Enter full address"
            required
          />
        </Form.Group>

        {/* Username */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Username *</Form.Label>
          <Form.Control
            type="text"
            name="username"
            value={driverData.username}
            onChange={handleChange}
            placeholder="Enter username"
            required
          />
        </Form.Group>

        {/* Password */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>
            Password {editId ? "(Leave blank to keep same)" : "*"}
          </Form.Label>
          <div className="input-group">
            <Form.Control
              type={showPassword ? "text" : "password"}
              name="password"
              value={driverData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required={!editId}
            />
            <span
              className="input-group-text bg-white"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"}`}></i>
            </span>
          </div>
        </Form.Group>

        {/* License Number */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>License Number *</Form.Label>
          <Form.Control
            type="text"
            name="licenseNumber"
            value={driverData.licenseNumber}
            onChange={handleChange}
            placeholder="Enter license number"
            required
          />
        </Form.Group>

        {/* License Issue Date */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>License Issue Date *</Form.Label>
          <Form.Control
            type="date"
            name="licenseIssueDate"
            value={driverData.licenseIssueDate}
            onChange={handleChange}
            required
          />
        </Form.Group>

        {/* License Expiry Date */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>License Expiry Date *</Form.Label>
          <Form.Control
            type="date"
            name="licenseExpDate"
            value={driverData.licenseExpDate}
            onChange={handleChange}
            required
          />
        </Form.Group>

        {/* Upload License Copy */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Upload License Copy</Form.Label>
          <Form.Control
            type="file"
            name="licenseCopy"
            onChange={handleChange}
            accept="image/*,application/pdf"
          />
        </Form.Group>

        {/* Department */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Department</Form.Label>
          <Form.Select
            name="department"
            value={driverData.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            {Department.map((dept) => (
              <option key={dept._id} value={dept._id}>
                {dept.departmentName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        {/* Branch */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Branch Code *</Form.Label>
          <Form.Select
            name="branchCode"
            value={driverData.branchCode}
            onChange={handleBranchChange}
            required
          >
            <option value="">Select Branch</option>
            {branches?.map((b) => (
              <option key={b._id} value={b._id}>
                {b.branchCode}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        {/* Route */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Route *</Form.Label>
          <Form.Select
            name="route"
            value={driverData.route}
            onChange={handleChange}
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

        {/* Profile Image */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Profile Image</Form.Label>
          <Form.Control
            type="file"
            name="profileimage"
            onChange={handleChange}
            accept="image/*"
          />
        </Form.Group>

        {/* 🔹 Vehicle Details Section */}
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Status</Form.Label>
          <Form.Select
            name="status"
            value={driverData.status}
            onChange={handleChange}
          >
            <option value="">Select Status</option>
              <option >
              Active
              </option>
               <option >
              Inactive
              </option>
          </Form.Select>
        </Form.Group>
      </div>

      <Button type="submit" variant="primary" className="me-2">
        {editId ? "Update Driver" : "Add Driver"}
      </Button>
      <Button variant="secondary" onClick={closeModal}>
        Cancel
      </Button>
    </Form>
  </Modal.Body>
</Modal>



      {/* Table */}
      {driver.length === 0 ? (
        <p>No drivers added yet.</p>
      ) : (
        <Table striped bordered hover responsive className="mt-3 text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Profile</th>
              <th>Name</th>
              <th>Username</th>
              <th>DOB</th>
              <th>License No</th>
              <th>Contact</th>
              <th>Route</th>
              {/* <th>Vehicles</th> */}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {driver.map((drv, index) => (
              <tr key={drv._id}>
                <td>{index + 1}</td>
                <td>
                  {drv.profileimage ? (
                    <img
                      src={drv.profileimage}
                      alt="profile"
                      style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                    />
                  ) : (
                    <i className="bi bi-person-circle fs-3 text-muted"></i>
                  )}
                </td>
                <td>{drv.firstname} {drv.lastname}</td>
                <td>{drv.username}</td>
                <td>{drv.dateOfBirth}</td>
                <td>{drv.licenseNumber}</td>
                <td>{drv.phone}</td>
                <td>{drv.route?.routeNumber}</td>
                {/* <td>{`${drv?.assignVehicles?.vehicleType?.brand} ${drv?.assignVehicles?.vehicleType?.model}`}</td> */}
                <td>
                  <Button variant="outline-success" size="sm" className="me-1" onClick={() => handleView(index)}>
                    <i className="fas fa-eye"></i>
                  </Button>
                  <Button variant="outline-primary" size="sm" className="me-1" onClick={() => handleEdit(index)}>
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button variant="outline-danger" size="sm" onClick={() => handleDelete(index)}>
                    <i className="fas fa-trash-alt"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* View Modal */}
      <Modal show={showViewModal} onHide={closeViewModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Driver Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
     {/* View Modal body */}
{selectedDriver && (
  <div className="row">
    <div className="col-md-4 mb-3">
      {selectedDriver.profileimage ? (
        <img
          src={selectedDriver.profileimage}
          alt="Profile"
          className="img-fluid rounded border"
        />
      ) : (
        <i className="bi bi-person-circle fs-1 text-muted"></i>
      )}
    </div>
    <div className="col-md-8">
      <p><strong>Name:</strong> {selectedDriver.firstname} {selectedDriver.lastname}</p>
      <p><strong>Username:</strong> {selectedDriver.username}</p>
      <p><strong>Phone:</strong> {selectedDriver.phone}</p>
      <p><strong>License Number:</strong> {selectedDriver.licenseNumber}</p>
      <p><strong>License Expiry Date:</strong> {selectedDriver.licenseExpDate || "N/A"}</p>

      {/* Branch & Route */}
      <p><strong>Assign Branch:</strong> {selectedDriver?.branchCode?.branchName}</p>
      <p><strong>Assign Route:</strong> {selectedDriver?.route?.routeNumber}</p>

      {/* Vehicles */}
      <p><strong>Assigned Vehicles:</strong> 
        {selectedDriver.vehicles?.length > 0 
          ? selectedDriver.vehicles.map(v => v.economicNumber).join(", ")
          : "No Vehicle Assigned"}
      </p>

      <p><strong>Status:</strong> {selectedDriver.driverStatus ? "Active" : "Inactive"}</p>
      <p><strong>Created At:</strong> {new Date(selectedDriver.createdAt).toLocaleString()}</p>
    </div>
  </div>
)}

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeViewModal}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ManageDriver;
