import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../../Redux/Slice/UserSlice";
import { Modal, Button } from "react-bootstrap";
import profileImage from "../../assets/profile.png";
import EditProfileForm from "./EditProfile"; // 👈 Create this component separately

const ProfileView = () => {
  const userId = localStorage.getItem("userId");
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(getProfile(userId));
  }, [dispatch]);

  const userData = users?.data[0]?.data;

  return (
    <div className="py-4" style={{ maxWidth: "100%" }}>
      <div className="card shadow-sm p-4">
        <div className="text-center mb-4">
          <div
            className="mx-auto mb-3"
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={userData?.profileImage || profileImage}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <h3 className="fw-bold mb-0">UserName : {userData?.username}</h3>
        </div>

        <div className="mb-4">
          {[
            { label: "Employee ID", value: userData?._id },
            { label: "First Name", value: userData?.firstname },
            { label: "Last Name", value: userData?.lastname },
            { label: "Phone", value: userData?.phone },
            { label: "Role", value: userData?.roleName },
          ].map(({ label, value }) => (
            <div className="mb-2" key={label}>
              <strong>{label}:</strong> <span className="ms-2">{value}</span>
            </div>
          ))}
        </div>

        <div className="text-end">
          <Button onClick={() => setShowModal(true)} className="btn btn-primary">
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Modal for Edit Profile */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <EditProfileForm userData={userData} onClose={() => setShowModal(false)} />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ProfileView;
