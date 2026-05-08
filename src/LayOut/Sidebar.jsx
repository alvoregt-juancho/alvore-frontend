import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import { GetRoleswithPermisssion } from "../Redux/Slice/Role&PermissionSlice";
import { useDispatch, useSelector } from "react-redux";

function Sidebar({ isOpen, toggleSidebar }) {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const [Permission, setPermission] = useState(null);
  const [hover, setHover] = useState(false);

  const roleId = localStorage.getItem("roleId");

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);
  const closeSidebarOnMobile = () => {
    if (window.innerWidth <= 768) {
      toggleSidebar(false);
    }
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        toggleSidebar(true); // Desktop pe always open
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { getPermissions } = useSelector((state) => state.roles);
  console.log(getPermissions.data);
  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);


  const toggleMenu = (index, event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpenMenuIndex(openMenuIndex === index ? null : index);
  };

  // Permissions 

  const DashboardPermission = Permission && Permission.length > 0 && Permission[0]?.permission;


  const BrachesPermission = Permission && Permission.length > 0 && Permission[1]?.permission;


  const VehicleTypePermission = Permission && Permission.length > 0 && Permission[2]?.permission;
  const vehicleDivisionPermission = Permission && Permission.length > 0 && Permission[3]?.permission;
  const insurancePermission = Permission && Permission.length > 0 && Permission[4]?.permission;
  const vehiclePermission = Permission && Permission.length > 0 && Permission[5]?.permission;


  const PositionPermission = Permission && Permission.length > 0 && Permission[6]?.permission;
  const DepartmentPermission = Permission && Permission.length > 0 && Permission[7]?.permission;
  const createDriverPermission = Permission && Permission.length > 0 && Permission[8]?.permission;
  const DriverListPermission = Permission && Permission.length > 0 && Permission[9]?.permission;


  const RoutePermission = Permission && Permission.length > 0 && Permission[10]?.permission;


  const createChecklistPermission = Permission && Permission.length > 0 && Permission[11]?.permission;
  const checkListPermission = Permission && Permission.length > 0 && Permission[12]?.permission;
  const FilledcheckListPermission = Permission && Permission.length > 0 && Permission[13]?.permission;


  const BranchReportPermission = Permission && Permission.length > 0 && Permission[14]?.permission;
  const RouteReportPermission = Permission && Permission.length > 0 && Permission[15]?.permission;
  const EconamicUnitsPermission = Permission && Permission.length > 0 && Permission[16]?.permission;
  const AnswerReportPermission = Permission && Permission.length > 0 && Permission[17]?.permission;



  const UserInterfacePermission = Permission && Permission.length > 0 && Permission[18]?.permission;

  const roleName = localStorage.getItem('roleName')
  return (
    <div className={`sidebar ${isOpen ? "expanded" : "collapsed"} px-0`}>
      <div className="sidebar-toggle" onClick={toggleSidebar}>
        <FontAwesomeIcon
          icon={isOpen ? FaChevronLeft : FaChevronRight}
          className="sidebar-toggle-icon transition-transform duration-300 hover:scale-110"
        />
      </div>

      <ul className="menu">

        {
          DashboardPermission === true && (
            <li className="menu-item">
              <NavLink
                to="/dashboard"
                onClick={closeSidebarOnMobile}
                className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                activeClassName="active"
              >
                <i className="nav-icon fa-solid fa-gauge menu-icon"></i>
                {isOpen && <span className="menu-text">Dashboard</span>}
              </NavLink>
            </li>
          )
        }

        {/* Branches */}
        {
          BrachesPermission === true && (
            <li className="menu-item">
              <NavLink
                to="/branches"
                onClick={closeSidebarOnMobile}
                className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                activeClassName="active"
              >
                <i className="nav-icon fa-solid fa-list-check menu-icon"></i>
                {isOpen && <span className="menu-text">Branches</span>}
              </NavLink>
            </li>
          )
        }
 {
          RoutePermission === true && (
            <li className="menu-item">
              <NavLink
                to="/createroute"
                onClick={closeSidebarOnMobile}

                className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                activeClassName="active"
              >
                <i className="nav-icon fa-solid fa-route menu-icon"></i>
                {isOpen && <span className="menu-text">Route</span>}
              </NavLink>
            </li>
          )
        }
        {/* Vehicle Management */}
        <li className="menu-item">
          {(
            VehicleTypePermission === true || vehicleDivisionPermission == true || insurancePermission === true || vehiclePermission === true
          ) && (
              <div
                className="menu-link dropdown-toggle d-flex align-items-center transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                onClick={(e) => toggleMenu(0, e)}

                role="button"
                tabIndex={0}
              >
                <i className="nav-icon fa-solid fa-car menu-icon"></i>
                {isOpen && <span className="menu-text">Vehicle Management</span>}
              </div>
            )
          }

          {isOpen && openMenuIndex === 0 && (
            <ul className="list-unstyled ps-4 transition-all duration-300 overflow-hidden max-h-0 animate-grow-down">
              {
                VehicleTypePermission === true && (
                  <li className="menu-item">
                    <NavLink to="/vehicletype" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",  // Teal green background
                            borderRadius: "40%",         // Rounded shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                            
                          }}
                        >
                          <i className="fa-solid fa-car-side" style={{ color: "#fff", fontSize: "16px" }}></i>
                        </div>

                        <span className="menu-text">Vehicle Type</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                vehicleDivisionPermission === true && (
                  <li className="menu-item">
                    <NavLink to="vehicledivision" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",  // Teal green background
                            borderRadius: "40%",         // Rounded shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i className="fa-solid fa-sitemap" style={{ color: "#fff", fontSize: "16px" }}></i>
                        </div>

                        <span className="menu-text">Vehicle Division</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                insurancePermission === true && (
                  <li className="menu-item">
                    <NavLink to="vehicleinsurance" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal green background
                            borderRadius: "40%",        // Rounded shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i className="fa-solid fa-file-contract" style={{ color: "#fff", fontSize: "16px" }}></i>
                        </div>

                        <span className="menu-text">Insurance Company</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                vehiclePermission === true && (
                  <li className="menu-item">
                    <NavLink to="managevehicle" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal green background
                            borderRadius: "40%",        // Rounded shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i className="fa-solid fa-screwdriver-wrench" style={{ color: "#fff", fontSize: "16px" }}></i>
                        </div>

                        <span className="menu-text">Vehicle Management</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
            </ul>
          )}
        </li>

        {/* Employee Management */}
        <li className="menu-item">
          {
            (PositionPermission === true || DepartmentPermission === true || createDriverPermission === true || DriverListPermission === true) && (
              <div
                className="menu-link dropdown-toggle d-flex align-items-center transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                onClick={(e) => toggleMenu(1, e)}
                role="button"
                tabIndex={0}
              >
                <i className="nav-icon fa-solid fa-users menu-icon"></i>
                {isOpen && <span className="menu-text">Employee Management</span>}
              </div>
            )
          }

          {isOpen && openMenuIndex === 1 && (
            <ul className="list-unstyled ps-4 transition-all duration-300 overflow-hidden max-h-0 animate-grow-down">
              {
                PositionPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/positionpage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal-green badge
                            borderRadius: "40%",        // Circle
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-user-tie"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>

                        <span className="menu-text">Position</span>
                      </div>
                    </NavLink>
                  </li>
                )
              }
              {
                DepartmentPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/departmentpage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal background
                            borderRadius: "40%",        // Circular shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-building"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>

                        <span className="menu-text">Department</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                createDriverPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/managedriver" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal background
                            borderRadius: "40%",        // Circle shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-id-card"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>

                        <span className="menu-text">Driver (User)</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                DriverListPermission === true &&
                (
                  <li className="menu-item">
                    <NavLink to="/showusers" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e", // Teal background
                            borderRadius: "40%",        // Circular shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-users"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>

                        <span className="menu-text">User List</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
            </ul>
          )}
        </li>

        {/* Routes */}

       

        {/* Checklist */}
        <li className="menu-item">
          {
            (createChecklistPermission === true || checkListPermission === true || FilledcheckListPermission === true) && (
              <div
                className="menu-link dropdown-toggle d-flex align-items-center transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                onClick={(e) => toggleMenu(3, e)}
                role="button"
                tabIndex={0}
              >
                <i className="nav-icon fa-solid fa-clipboard-check menu-icon"></i>
                {isOpen && <span className="menu-text">Checklist</span>}
              </div>
            )
          }

          {isOpen && openMenuIndex === 3 && (
            <ul className="list-unstyled ps-4 transition-all duration-300 overflow-hidden max-h-0 animate-grow-down">
              {
                createChecklistPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/createcheaklistpage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-plus"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Create Checklist</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                checkListPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/showcheaklistpage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-list-check"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Show Checklist</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                FilledcheckListPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/fillchecklist" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-list-check"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Fiiled Checklist</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
            </ul>
          )}
        </li>

        {/* Reports */}
        <li className="menu-item">
          {
            (BranchReportPermission === true || RouteReportPermission === true || AnswerReportPermission === true || EconamicUnitsPermission === true) && (
              <div
                className="menu-link dropdown-toggle d-flex align-items-center transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                onClick={(e) => toggleMenu(4, e)}
                role="button"
                tabIndex={0}
              >
                <i className="nav-icon fa-solid fa-chart-bar menu-icon"></i>
                {isOpen && <span className="menu-text">Reports</span>}
              </div>
            )
          }

          {isOpen && openMenuIndex === 4 && (
            <ul className="list-unstyled ps-4 transition-all duration-300 overflow-hidden max-h-0 animate-grow-down">
              {
                BranchReportPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/cheaklistperbranch" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-code-branch"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Checklists Per Branch</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }

              {
                RouteReportPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/cheaklistperroute" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",      // Changed here
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-route"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Checklists Per Route</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                EconamicUnitsPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/cheaklisteconomicunit" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",     // Oval shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-coins"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Checklists Economic Unit</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
              {
                AnswerReportPermission === true && (
                  <li className="menu-item">
                    <NavLink to="/cheaklistanswerreportunit" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",  // Oval shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-file-alt"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Checklists Answer Report Unit</span>
                      </div>

                    </NavLink>
                  </li>
                )
              }
            </ul>
          )}
        </li>

        {/* User Interface */}
        {
          UserInterfacePermission === true && (
            <li className="menu-item">
              <NavLink
                to="/createuserspage"
                onClick={closeSidebarOnMobile}

                className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                activeClassName="active"
              >
                <i className="nav-icon fa-solid fa-user menu-icon"></i>
                {isOpen && <span className="menu-text">User Interface</span>}
              </NavLink>
            </li>
          )
        }



        {/* Role Permission */}
         <li className="menu-item">
              <div
                className="menu-link dropdown-toggle d-flex align-items-center transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                onClick={(e) => toggleMenu(6, e)}
                role="button"
                tabIndex={0}
              >
                <i className="nav-icon fa-solid fa-shield menu-icon"></i>
                {isOpen && <span className="menu-text">Role Permission</span>}
              </div>

              {isOpen && openMenuIndex === 6 && (
                <ul className="list-unstyled ps-4 transition-all duration-300 overflow-hidden max-h-0 animate-grow-down">
                  <li className="menu-item">
                    <NavLink to="/rolepage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",  // Oval shape
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-user-tag"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Role</span>
                      </div>

                    </NavLink>
                  </li>
                  <li className="menu-item">
                    <NavLink to="/permissionpage" onClick={closeSidebarOnMobile}
                      className="menu-link transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600" activeClassName="active">
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            backgroundColor: "#0f766e",
                            borderRadius: "40%",
                            padding: "10px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "35px",
                            height: "35px",
                          }}
                        >
                          <i
                            className="fa-solid fa-key"
                            style={{ color: "#fff", fontSize: "16px" }}
                          ></i>
                        </div>
                        <span className="menu-text">Permission</span>
                      </div>

                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

        {/* Logout */}
     <li className="menu-item">
      <NavLink
        to="/"
        className="menu-link transition-colors duration-200 hover:bg-blue-50"
        activeClassName="active"
        onClick={closeSidebarOnMobile}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        <i
          className="nav-icon fa-solid fa-right-from-bracket menu-icon"
          style={{
            backgroundColor: "#0f766e",
            color: "white",
            padding: "5px",
            borderRadius: "10px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "30px",
            height: "30px",
          }}
        ></i>

        {isOpen && (
          <span
            style={{
              color: hover ? "red" : "black",
              transition: "color 0.3s ease",
              fontWeight: 500,
            }}
          >
            Logout
          </span>
        )}
      </NavLink>
    </li>

      </ul>
    </div>
  );
}

export default Sidebar;