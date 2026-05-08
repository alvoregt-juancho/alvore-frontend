import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, createUser, updateUser, deleteUser } from "../../Redux/Slice/UserSlice";

const roles = ["Admin", "User", "Manager"];
const countries = [
  { code: "MX", dialCode: "+52", flag: "🇲🇽" },
  { code: "US", dialCode: "+1", flag: "🇺🇸" },
  { code: "IN", dialCode: "+91", flag: "🇮🇳" },
];

const Users = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users?.data || []);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    phone: "",
    licenseNumber: "",
    licenseExpDate: "",
    profileimage: null,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [role, setRole] = useState("driver");
  const [licenseExpiration, setLicenseExpiration] = useState("");
  const [passwordShown, setPasswordShown] = useState(false);
  const [validated, setValidated] = useState(false);
  const [showUserList, setShowUserList] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const togglePassword = () => setPasswordShown((prev) => !prev);
  const resetForm = () => {
    setFormData({
      firstname: "",
      lastname: "",
      username: "",
      phone: "",
      password: "",
      licenseNumber: "",
      licenseExpDate: "",
      profileimage: null,
    });
    setLicenseExpiration("");
    setRole("");
    setValidated(false);
    setIsEditMode(false);
    setEditId(null);
    // Reset file input manually
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formPayload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) formPayload.append(key, value);
    });
    formPayload.set("phone", selectedCountry.dialCode + formData.phone);
    formPayload.set("licenseExpDate", licenseExpiration);
    formPayload.set("role", role);

    try {
      if (isEditMode) {
        await dispatch(updateUser({ id: editId, formData: formPayload }));
        alert("User updated successfully!");

      } else {
        await dispatch(createUser(formPayload));
        alert("User created successfully!");


      }
      dispatch(fetchUsers());
      resetForm();
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      phone: user.phone,
      password: "",
      licenseNumber: user.licenseNumber,
      licenseExpDate: user.licenseExpDate,
      profileimage: null,
    });
    setLicenseExpiration(user.licenseExpDate);
    setSelectedCountry(countries.find(c => user.phone.startsWith(c.dialCode)) || countries[0]);
    setRole(user.role);
    setIsEditMode(true);
    setEditId(user._id);
    setCurrentImage(user.profileimage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await dispatch(deleteUser(id));
        dispatch(fetchUsers());
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const filteredUsers = users.filter((user) =>
    [user.firstname, user.lastname, user.username, user.phone]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid p-4 bg-light">
      <div className="text-center mb-4 p-4 bg-white rounded shadow-sm">
        <div className="mx-auto rounded-circle bg-secondary" style={{ width: 80, height: 80 }}></div>
        <h5 className="mt-3 text-dark">First Name Last Name</h5>
      </div>

      {/* Form */}
      <form
        noValidate
        className={`bg-white p-4 rounded shadow-sm ${validated ? "was-validated" : ""}`}
        onSubmit={handleSubmit}
      >
        <div className="row">
          {[
            { label: "Username", name: "username" },
            { label: "License Number", name: "licenseNumber" },
            { label: "First Name", name: "firstname", col: 3 },
            { label: "Last Name", name: "lastname", col: 3 },
          ].map(({ label, name, col = 6 }) => (
            <div key={name} className={`col-md-${col} mb-3`}>
              <label htmlFor={name} className="form-label fw-normal">* {label}</label>
              <input
                type="text"
                id={name}
                name={name}
                className="form-control"
                placeholder={`Enter ${label}`}
                value={formData[name]}
                onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                required
              />
              <div className="invalid-feedback">{label} is required</div>
            </div>
          ))}

          <div className="col-md-6 mb-3">
            <label htmlFor="licenseExpiration" className="form-label fw-normal">* License Expiration Date</label>
            <input
              type="date"
              className="form-control"
              value={licenseExpiration}
              onChange={(e) => setLicenseExpiration(e.target.value)}
              required
            />
            <div className="invalid-feedback">License Expiration Date is required</div>
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="profileimage" className="form-label">Upload License</label>
            <input
              type="file"
              id="profileimage"
              name="profileimage"
              className="form-control"
              onChange={(e) => setFormData({ ...formData, profileimage: e.target.files[0] })}
            />

          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="password" className="form-label fw-normal">* Password</label>
            <div className="input-group">
              <input
                type={passwordShown ? "text" : "password"}
                className="form-control"
                placeholder="Enter Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={togglePassword}
                tabIndex={-1}
              >
                <i className={`bi ${passwordShown ? "bi-eye-slash" : "bi-eye"}`}></i>


              </button>
              <div className="invalid-feedback">Password is required</div>
            </div>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-normal">* Phone Number</label>
            <div className="input-group">
              <button type="button" className="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                {selectedCountry.flag} {selectedCountry.dialCode}
              </button>
              <ul className="dropdown-menu">
                {countries.map((c) => (
                  <li key={c.code}>
                    <button className="dropdown-item" onClick={() => setSelectedCountry(c)}>
                      {c.flag} {c.dialCode}
                    </button>
                  </li>
                ))}
              </ul>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
              <div className="invalid-feedback">Phone Number is required</div>
            </div>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-normal">* Position</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="" disabled>Select Role</option>
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <div className="invalid-feedback">Role is required</div>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label fw-normal">* Division</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="" disabled>Select Role</option>
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <div className="invalid-feedback">Role is required</div>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2 mt-3">
          <button type="button" className="btn btn-light" onClick={resetForm}>Cancel</button>
          <button type="submit" className="btn btn-primary">{isEditMode ? "Update" : "Create"}</button>
        </div>
      </form >

      {/* User List Toggle */}
      <div div className="mt-4 text-start" >
        <button className="btn btn-outline-secondary" onClick={() => setShowUserList(!showUserList)}>
          {showUserList ? "Hide User List" : "Show User List"}
        </button>
      </div >

      {/* User List */}
      {
        showUserList && (
          <div className="table-responsive mt-3 p-3 rounded bg-white">
            <table className="table table-bordered table-striped table-hover align-middle text-center">
              <thead className="table-white">
                <tr>
                  <th>License Image</th>
                  <th>Username</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>License Number</th>
                  <th>License Expiration</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length ? filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>{user.profileimage === "N/A" ? "N/A" : <img src={user.profileimage} alt="Profile" style={{ width: 50, height: 50, borderRadius: "50%" }} />}</td>
                    <td>{user.username}</td>
                    <td>{user.firstname}</td>
                    <td>{user.lastname}</td>
                    <td>{user.licenseNumber}</td>
                    <td>{user.licenseExpDate}</td>
                    <td>{user.role}</td>
                    <td>{user.phone}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(user)}>
                          <i className="fas fa-edit me-1"></i>Edit
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(user._id)}>
                          <i className="fas fa-trash-alt me-1"></i>Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="9">No matching units found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )
      }
    </div >
  );
};

export default Users;