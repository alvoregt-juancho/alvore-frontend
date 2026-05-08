import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { RiMenuFold3Fill } from "react-icons/ri";
import { useEffect, useState } from "react";

function Header({ toggleSidebar }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNotification = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.clear();
  };

  const notifications = [
    { id: 1, message: "New message received", isNew: true },
    { id: 2, message: "Your order is shipped", isNew: false },
    { id: 3, message: "New comment on post", isNew: true },
  ];

  const hasNewNotifications = notifications.some((n) => n.isNew);
  const userName = localStorage.getItem("username") || "Admin";
  const role = localStorage.getItem("roleName") || "Admin";
  const userId = localStorage.getItem("userId") || "1";

  useEffect(() => {
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        if (!document.querySelector("#google_translate_element select")) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: "en,es",
              layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            },
            "google_translate_element"
          );
        }
      };

      const existingScript = document.querySelector("script[src*='translate_a/element.js']");
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, []);

  return (
    <>
      <nav className="navbar bg-white shadow-sm px-4 py-2 d-flex justify-content-between align-items-center">
        {/* Left Side: Logo & Sidebar Toggle */}
        <div className="d-flex align-items-center gap-5">
          <img src={logo} alt="Logo" style={{ height: "45px" }} />

          <button
            className="btn border-0 fs-4 text-dark p-0"
            onClick={toggleSidebar}
            title="Toggle Sidebar"
          >
            <RiMenuFold3Fill />
          </button>
        </div>

        {/* Right Side: Actions */}
        <div className="d-flex align-items-center gap-4">
          {/* 🌐 Google Translate */}
          <div id="google_translate_element" className="d-none d-md-block" />

          {/* 🔔 Notification */}
          <div className="position-relative">
            <i
              className="fa-solid fa-bell fs-5 text-dark"
              onClick={toggleNotification}
              role="button"
              style={{ cursor: "pointer" }}
              title="Notifications"
            ></i>
            {hasNewNotifications && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: "0.6rem" }}>
                ●
              </span>
            )}
          </div>

          {/* 👤 Profile Dropdown */}
          <div className="dropdown">
            <div
              className="d-flex align-items-center gap-2 dropdown-toggle"
              id="profileDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ cursor: "pointer" }}
            >
              <div className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: "35px", height: "35px" }}>
                {userName[0]?.toUpperCase()}
              </div>
              <div className="d-none d-md-block text-start">
                <div className="fw-semibold">{userName}</div>
                <small className="text-muted">{role}</small>
              </div>
            </div>
            <ul className="dropdown-menu dropdown-menu-end mt-2" aria-labelledby="profileDropdown">
              <li>
                <Link className="dropdown-item" to={`/profile/${userId}`}>My Profile</Link>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <Link className="dropdown-item text-danger" to="/" onClick={handleLogout}>Sign Out</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 🚨 Notification Sidebar */}
      <div
        className={`notification-panel shadow ${isOpen ? "show" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: isOpen ? 0 : "-350px",
          width: "320px",
          height: "100vh",
          backgroundColor: "#fff",
          zIndex: 1050,
          transition: "right 0.3s ease-in-out",
          borderLeft: "1px solid #eee",
          padding: "1rem",
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-bold mb-0">🔔 Notifications</h6>
          <button className="btn btn-sm btn-outline-danger" onClick={toggleNotification}>Close</button>
        </div>
        <ul className="list-group list-group-flush">
          {notifications.map((n) => (
            <li key={n.id} className={`list-group-item ${n.isNew ? "fw-bold" : ""}`}>
              {n.message}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Header;
