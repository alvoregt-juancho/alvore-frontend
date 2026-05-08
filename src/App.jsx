import { useState, Suspense, lazy } from "react";
import {
  HashRouter  as Router, Routes, Route, useLocation,
} from "react-router-dom";
import "./App.css";
// Import at the top
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./LayOut/Header";
import Sidebar from "./LayOut/Sidebar";
import Loader from "./LayOut/Loader";
import Branches from "./Components/Admin/Branches";
import Units from "./Components/Admin/Units";
import Users from "./Components/Admin/Users";
import MainRoutes from "./Components/Admin/MainRoutes";
import Settings from "./Components/Admin/Settings";
import ReportList from "./Components/Admin/ReportList";
import Cheaklist from "./Components/Admin/Cheaklist";
import CheaklistPerBranch from "./Components/CheckListPerBranchReport/ChecklistPerBranch";
import ChecklistPerRoute from "./Components/Admin/ReportChecklistPerRoute";
import CheaklistEconomicUnit from "./Components/Admin/ChecklistEconomicUnit";
import CheaklistAnswerReportUnit from "./Components/Admin/ChecklistAnswerReportUnit";
import FlagItems from "./Components/Admin/FlagItems";
import ReportChecklistPerBranch from "./Components/Admin/ReportChecklistPerBranch";
import ReportChecklistPerRoute from "./Components/Admin/ReportChecklistPerRoute";
import ReportEconomicUnit from "./Components/Admin/ReportEconomicUnit";
import ReportAnswerReportUnit from "./Components/Admin/ReportAnswerReportUnit";
import Fillchecklist from "./Components/CheckList/fillchecklist";
import CreateRoute from "./Components/Admin/CreateRoute";
import CreateChecklistPage from "./Components/CheckList/CreateChecklistPage";
import ShowChecklistPage from "./Components/CheckList/CheckListList";
import CreateUserPage from "./Components/Admin/CreateUserPage";
import VehicleType from "./Components/Admin/VehicleType";
import VehicleDivision from "./Components/Admin/VehicleDivision";
import VehicleInsurance from "./Components/Admin/VehicleInsurance";
import ManageVehicle from "./Components/Admin/ManageVehicle";
import PositionPage from "./Components/Admin/PositionPage";
import DepartmentPage from "./Components/Admin/DepartmentPage";
import ManageDriver from "./Components/Admin/ManageDriver";
import ShowUsers from "./Components/Admin/ShowUsers";
import RolePage from "./Components/Admin/RolePage";
import PermissionPage from "./Components/Admin/PermissionPage";
import Profile from "./Components/Admin/Profile";
import EditProfile from "./Components/Admin/EditProfile";
import EditCheckList from "./Components/Admin/EditCheckList";
import FilledReport from "./Components/CheckListPerBranchReport/FilledReport";
import OrangeFlagChecklistDetail from "./Components/CheckListPerBranchReport/OrangeFlagChecklistDetail";
import RedFlagChecklistDetail from "./Components/CheckListPerBranchReport/RedFlagChecklistDetail"
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
// Lazy load components
const Login = lazy(() => import("./Auth/Login"));

const AdminDashboard = lazy(() =>
  import("./Components/Admin/AdminDashboard/AdminDashboard")
);

function AppContent() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="App">
      {!isLoginPage && <Header toggleSidebar={toggleSidebar} />}

      <div className="app-container">
        {!isLoginPage && (
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        )}

        <div className="main-content">
          <Suspense
            // fallback={}
            >
         <Routes>
  {/* Public Route */}
  <Route path="/" element={<Login />} />

  {/* Protected Routes */}
  <Route
    path="*"
    element={
      <ProtectedRoute>
        <Routes>
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/units" element={<Units />} />
          <Route path="/vehicletype" element={<VehicleType />} />
          <Route path="/vehicledivision" element={<VehicleDivision />} />
          <Route path="/vehicleinsurance" element={<VehicleInsurance />} />
          <Route path="/managevehicle" element={<ManageVehicle />} />
          <Route path="/positionpage" element={<PositionPage />} />
          <Route path="/departmentpage" element={<DepartmentPage />} />
          <Route path="/managedriver" element={<ManageDriver />} />
          <Route path="/showusers" element={<ShowUsers />} />
          <Route path="/rolepage" element={<RolePage />} />
          <Route path="/permissionpage" element={<PermissionPage />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/editprofile/:userId" element={<EditProfile />} />
          <Route path="/users" element={<Users />} />
          <Route path="/createuserspage" element={<CreateUserPage />} />
          <Route path="/mainRoutes" element={<MainRoutes />} />
          <Route path="/createroute" element={<CreateRoute />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/reportList" element={<ReportList />} />
          <Route path="/cheaklist" element={<Cheaklist />} />
          <Route path="/createcheaklistpage" element={<CreateChecklistPage />} />
          <Route path="/showcheaklistpage" element={<ShowChecklistPage />} />
          <Route path="/editCheckList/:id" element={<EditCheckList />} />
          <Route path="/orangeflagchecklistdetail" element={<OrangeFlagChecklistDetail />} />
          <Route path="/redflagchecklistdetail" element={<RedFlagChecklistDetail />} />
          <Route path="/filled-checklist/:branchId" element={<FilledReport />} />
          <Route path="/cheaklistperbranch" element={<CheaklistPerBranch />} />
          <Route path="/cheaklistperroute" element={<ChecklistPerRoute />} />
          <Route path="/cheaklisteconomicunit" element={<CheaklistEconomicUnit />} />
          <Route path="/cheaklistanswerreportunit" element={<CheaklistAnswerReportUnit />} />
          <Route path="/checklist-flags/:flagType/:route" element={<FlagItems />} />
          <Route path="/reportchecklistperbranch" element={<ReportChecklistPerBranch />} />
          <Route path="/reportchecklistperroute" element={<ReportChecklistPerRoute />} />
          <Route path="/reportchecklisteconomicunit" element={<ReportEconomicUnit />} />
          <Route path="/reportanswerreportunit" element={<ReportAnswerReportUnit />} />
          <Route path="/fillchecklist" element={<Fillchecklist />} />
        </Routes>
      </ProtectedRoute>
    }
  />
</Routes>

          </Suspense>
        </div>
      </div>
       <ToastContainer
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
