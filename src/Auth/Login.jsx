import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import Swal from "sweetalert2";
import axios from "axios";
import { apiUrl } from "../utilities/config";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Login.css"; // ✅ Add this new CSS file

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      Swal.fire("Error!", "Please enter username and password", "error");
      return;
    }

    try {
      const response = await axios.post(`${apiUrl}/login`, {
        username,
        password,
      });
      console.log(response, "response");
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.user.username);
      localStorage.setItem("userId", response.data.user._id);
      localStorage.setItem("firstname", response.data.user.firstname);
      localStorage.setItem("lastname", response.data.user.lastname);
      localStorage.setItem("roleId", response.data.roleId);
      
      if (response.data.user.branchCode) {
        localStorage.setItem("branchId", response.data.user.branchCode._id || response.data.user.branchCode);
      }
      if (response.data.user.route) {
        localStorage.setItem("routeId", response.data.user.route._id || response.data.user.route);
      }
navigate("/dashboard", {
  state: { roleName: response.data.roleName }
});

      Swal.fire("Success!", response.data.message || "Login successful", "success")
      await navigate("/dashboard");

    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Invalid login credentials or server error";
      Swal.fire("Error!", errorMessage, "error");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">
      <div className="card login-card shadow-lg">
        <div className="card-header text-center login-header">
          <img src={logo} alt="logo" className="logo-img mb-3" />
          <h4 className="fw-bold text-white">Sign in to your account</h4>
          <p className="text-bold small">Login to your dashboard</p>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleLogin}>
            {/* Username */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><i className="bi bi-person" /></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><i className="bi bi-lock" /></span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="input-group-text bg-white toggle-icon"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                >
                  <i className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"}`} />
                </span>
              </div>
            </div>

            {/* Remember me */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="remember" />
                <label className="form-check-label" htmlFor="remember">
                  Remember me
                </label>
              </div>
              {/* <a href="#" className="text-decoration-none small text-primary">Forgot password?</a> */}
            </div>

            {/* Submit */}
            <div className="d-grid">
              <button type="submit" className="btn btn-gradient">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Access
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
