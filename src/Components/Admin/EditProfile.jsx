import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateUser } from "../../Redux/Slice/UserSlice";

const EditProfileForm = ({ userData, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    firstname: userData?.firstname || "",
    lastname: userData?.lastname || "",
    phone: userData?.phone || "",
    username: userData?.username || "",
    profileimage: userData?.profileimage || "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id: userData._id, data: formData }));
    onClose(); // Close modal after update
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label>User Name</label>
        <input type="text" name="username" value={formData.username} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-2">
        <label>First Name</label>
        <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Last Name</label>
        <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Phone</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Profile</label>
        <input type="file" name="profile" value={formData.profileimage} onChange={handleChange} className="form-control" />
      </div>
      <div className="text-end">
        <button type="submit" className="btn btn-success me-2">Save</button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
};

export default EditProfileForm;
